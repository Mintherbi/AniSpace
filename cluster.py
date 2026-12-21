import csv
from collections import Counter
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory

import duckdb
import numpy as np
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics import silhouette_score
from threadpoolctl import threadpool_limits

from analyze import OUT, RESULT, SEED, profiles


def load():
    return duckdb.sql(f"""
        WITH cast_data AS (
            SELECT character_id, any_value(name) AS name,
                   list(anime_id ORDER BY anime_id) AS works,
                   list(title ORDER BY anime_id) AS titles,
                   list(role ORDER BY anime_id) AS roles,
                   any_value(gender_raw) AS gender,
                   any_value(height_cm) AS height, any_value(weight_kg) AS weight,
                   any_value(age_years) AS age
            FROM '{OUT}/cast_features.parquet' GROUP BY character_id
        )
        SELECT * FROM '{RESULT}/characters.parquet'
        JOIN cast_data USING (character_id) ORDER BY character_id
    """).to_arrow_table().to_pylist()


def features(rows):
    extra = []
    for row in rows:
        roles = Counter(row['roles'])
        known = roles.total() - roles[None]
        shares = [roles[r] / known if known else np.nan for r in ('main', 'support', 'guest')]
        gender = row['gender']
        sex = 1 if gender in (['女'], ['♀'], ['雌']) else -1 if gender in (['男'], ['♂'], ['雄']) else 0
        values = [row[key] or [] for key in ('height', 'weight', 'age')]
        extra.append([*shares, sex, *(v[0] if len(v) == 1 else np.nan for v in values)])
    x = np.array(extra)
    x[:, :3] = (x[:, :3] - np.nanmean(x[:, :3], axis=0)) * 0.25
    x[:, 3] *= 0.15
    # Bound extreme fictional measurements; missing values stay at the median.
    q1, median, q3 = np.nanpercentile(x[:, 4:], [25, 50, 75], axis=0)
    x[:, 4:] = np.clip((x[:, 4:] - median) / np.maximum(q3 - q1, 1), -2, 2) * 0.1
    return np.column_stack(([row['vector'] for row in rows], np.nan_to_num(x)))


def representatives(rows, ordered, limit=5):
    seen = set()
    selected = []
    for i in ordered:
        if seen.isdisjoint(rows[i]['works']):
            selected.append(i)
            seen.update(rows[i]['works'])
            if len(selected) == limit:
                break
    return selected


@threadpool_limits.wrap(limits=1)
def cluster():
    rows = load()
    x = features(rows)
    scores = {}
    for k in (8, 12, 16, 24, 32):
        model = KMeans(k, n_init=5, random_state=SEED).fit(x)
        score = silhouette_score(x, model.labels_, sample_size=4000, random_state=SEED)
        print(k, score, flush=True)
        scores[k] = score
        if k == max(scores, key=scores.get):
            best = model

    texts, _ = profiles()
    encoder = CountVectorizer(analyzer='char', ngram_range=(2, 2), binary=True, min_df=30)
    counts = encoder.fit_transform(texts[row['character_id']] for row in rows)
    terms = encoder.get_feature_names_out()
    baseline = np.asarray(counts.mean(axis=0)).ravel()
    distances = np.linalg.norm(x - best.cluster_centers_[best.labels_], axis=1)
    with TemporaryDirectory(dir=RESULT) as tmp:
        folder = Path(tmp)
        write_csv(folder, rows, best, distances, counts, baseline, terms)
        for name in ('clusters.csv', 'cluster_members.csv'):
            (folder/name).replace(RESULT/name)


def write_csv(folder, rows, best, distances, counts, baseline, terms):
    with StringIO(newline='') as summary, StringIO(newline='') as members:
        groups, people = csv.writer(summary), csv.writer(members)
        fields = ['character_id', 'name', 'distance', 'anime_ids', 'titles']
        groups.writerow(['cluster', 'characters', 'works', 'bigrams', 'rank', *fields])
        people.writerow(['cluster', *fields])
        for label in range(best.n_clusters):
            ids = np.flatnonzero(best.labels_ == label)
            ordered = ids[np.argsort(distances[ids], kind='stable')]
            ranks = {i: rank for rank, i in enumerate(representatives(rows, ordered), 1)}
            works = {a for i in ids for a in rows[i]['works']}
            delta = np.asarray(counts[ids].mean(axis=0)).ravel() - baseline
            keywords = [terms[j] for j in np.argsort(-delta) if terms[j].isalpha() and delta[j] > 0][:8]
            for i in ordered:
                row = rows[i]
                info = [row['character_id'], row['name'], round(distances[i], 6),
                        ' | '.join(map(str, row['works'])), ' | '.join(row['titles'])]
                people.writerow([label + 1, *info])
                if i in ranks:
                    groups.writerow([label + 1, len(ids), len(works), ' '.join(keywords), ranks[i], *info])
        (folder/'clusters.csv').write_bytes(summary.getvalue().encode('utf-8-sig'))
        (folder/'cluster_members.csv').write_bytes(members.getvalue().encode('utf-8-sig'))


if __name__ == '__main__':
    cluster()
