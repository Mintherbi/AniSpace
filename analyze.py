import argparse
import csv
import re
from collections import defaultdict
from zipfile import ZipFile

import gudhi
import numpy as np
import pyarrow as pa
import pyarrow.parquet as pq
from scipy.optimize import minimize_scalar
from scipy.spatial.distance import pdist, squareform
from scipy.special import logsumexp
from scipy.stats import false_discovery_control
from sklearn.decomposition import TruncatedSVD
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import normalize
from threadpoolctl import threadpool_limits

from collect import BGM, BGM_SHA, OUT, ROOT, download, records

RESULT = ROOT / 'analysis'
SEED = 42
DRAWS = 199


def profiles():
    names = defaultdict(set)
    for row in pq.read_table(OUT/'cast_features.parquet', columns=['character_id','name','title','title_cn']).to_pylist():
        names[row['character_id']].update([row['name'], row['title'], row['title_cn']])
    neighbors = defaultdict(set)
    for row in pq.read_table(OUT/'character_relation.parquet').to_pylist():
        left, right = row['character_id'], row['related_id']
        if left != right:
            neighbors[left].add(right)
            neighbors[right].add(left)
    texts = {}
    with ZipFile(download('bangumi.zip', BGM, BGM_SHA)) as archive:
        for row in records(archive, 'character.jsonlines'):
            cid = row['id']
            if cid not in names:
                continue
            text = row.get('summary') or ''
            for name in sorted(filter(None, names[cid]), key=lambda word: (-len(word), word)):
                if len(name) >= 2:
                    text = text.replace(name, ' ')
            text = re.sub(r'https?://\S+|[\W_]+', ' ', text).strip()
            if len(text.replace(' ', '')) >= 30:
                texts[cid] = text
    return texts, neighbors


@threadpool_limits.wrap(limits=1)
def embed():
    RESULT.mkdir(exist_ok=True)
    texts, neighbors = profiles()
    ids = sorted(texts)
    encoder = TfidfVectorizer(analyzer='char', ngram_range=(2, 2), min_df=12, max_df=0.5,
                              max_features=30000, sublinear_tf=True, dtype=np.float32)
    matrix = encoder.fit_transform(texts[cid] for cid in ids)
    model = TruncatedSVD(n_components=32, random_state=SEED)
    vectors = normalize(model.fit_transform(matrix))
    rows = [dict(character_id=cid, vector=vector.tolist(), text_length=len(texts[cid]),
                 recorded_degree=len(neighbors[cid])) for cid, vector in zip(ids, vectors)
            if np.isclose(np.linalg.norm(vector), 1)]
    pq.write_table(pa.Table.from_pylist(rows), RESULT/'characters.parquet')
    print('Eligible texts, vectors, explained variance:', len(ids), len(rows), model.explained_variance_ratio_.sum())


def geometry(points):
    distances = pdist(points)
    tree = gudhi.RipsComplex(distance_matrix=squareform(distances)).create_simplex_tree(max_dimension=2)
    tree.persistence()
    cycles = tree.persistence_intervals_in_dimension(1)
    return distances.mean(), float((cycles[:, 1] - cycles[:, 0]).sum())


def gibbs_beta(samples):
    def loss(beta):
        scores = samples * beta
        return (logsumexp(scores, axis=1) - scores[:, 0]).sum()

    return float(minimize_scalar(loss, bounds=(-100, 100), method='bounded').x)


def compare():
    coords = {row['character_id']: row['vector'] for row in pq.read_table(RESULT/'characters.parquet').to_pylist()}
    casts, pools, info = defaultdict(set), defaultdict(set), {}
    cols = ['anime_id','character_id','year','platform','title','genres','role']
    for row in pq.read_table(OUT/'cast_features.parquet', columns=cols).to_pylist():
        if row['role'] != 'main' or not row['year'] or row['platform'] is None:
            continue
        aid, cid = row['anime_id'], row['character_id']
        stratum = (row['year']//10, row['platform'])
        info[aid] = (stratum, row['title'], row['genres'] or [])
        casts[aid].add(cid)
        if cid in coords:
            pools[stratum].add(cid)
    pools = {key: np.array(sorted(ids)) for key, ids in pools.items()}
    results, samples, groups = [], [], defaultdict(list)
    for aid in sorted(casts):
        stratum, title, genres = info[aid]
        ids = sorted(cid for cid in casts[aid] if cid in coords)
        size = len(ids)
        if not 4 <= size <= 20 or size < 0.8 * len(casts[aid]) or len(pools[stratum]) < 5 * size:
            continue
        points = np.array([coords[cid] for cid in ids])
        rng = np.random.default_rng([SEED, aid])
        null = np.array([geometry([coords[cid] for cid in rng.choice(pools[stratum], size, replace=False)])
                         for _ in range(DRAWS)])
        observed = geometry(points)
        energy = np.linalg.svd(points - points.mean(axis=0), compute_uv=False)**2
        result = dict(anime_id=aid, title=title, main_count=len(casts[aid]), used=size,
                      pool_size=len(pools[stratum]), decade=stratum[0]*10, platform=stratum[1],
                      effective_dim=float(energy.sum()**2 / (energy @ energy)) if energy.sum() else 0.0)
        for index, key in enumerate(['distance','h1']):
            baseline = null[:, index]
            lower = (baseline <= observed[index]).sum()
            upper = (baseline >= observed[index]).sum()
            result[key] = observed[index]
            result[key+'_null'] = baseline.mean()
            result[key+'_p'] = min(1., 2*(1+min(lower, upper))/(DRAWS+1))
        for genre in ['ALL', *genres]:
            groups[genre].append(len(results))
        samples.append(np.r_[observed[0], null[:, 0]])
        results.append(result)
    if not results:
        raise ValueError('No eligible casts')
    for key in ['distance','h1']:
        adjusted = false_discovery_control([row[key+'_p'] for row in results], method='bh')
        for row, value in zip(results, adjusted):
            row[key+'_q'] = value
    with (RESULT/'works.csv').open('w', newline='', encoding='utf8') as stream:
        writer = csv.DictWriter(stream, fieldnames=results[0])
        writer.writeheader()
        writer.writerows(results)
    samples = np.array(samples)
    with (RESULT/'gibbs.csv').open('w', newline='', encoding='utf8') as stream:
        writer = csv.writer(stream)
        writer.writerow(['genre','works','observed_mean','null_mean','beta'])
        for genre, indices in sorted(groups.items()):
            if len(indices) >= 20:
                subset = samples[indices]
                writer.writerow([genre,len(indices),subset[:,0].mean(),subset[:,1:].mean(),gibbs_beta(subset)])
    print('Eligible works:',len(results))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--reuse-vectors', action='store_true')
    if not parser.parse_args().reuse_vectors:
        embed()
    compare()