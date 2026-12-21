import csv
import gzip
import json
from collections import defaultdict
from pathlib import Path

import numpy as np
import pyarrow.parquet as pq
from sklearn.decomposition import PCA
from threadpoolctl import threadpool_limits
from umap import UMAP

from collect import COLORS, OUT, ROOT


def rows(table, *columns):
    return pq.read_table(OUT / f'{table}.parquet', columns=list(columns)).to_pylist()


def hair_colors():
    candidates = defaultdict(set)
    for row in rows('visual_mention', 'character_id', 'field', 'color'):
        if row['field'] == 'hair_color':
            candidates[row['character_id']].add(row['color'])
    explicit = defaultdict(set)
    mapping = {**COLORS, '栗': 'brown', '褐': 'brown', 'ピンク': 'pink'}
    for row in rows('character_attribute', 'character_id', 'field', 'raw'):
        if row['field'] == 'hair_color':
            raw = row['raw']
            colors = explicit[row['character_id']]
            if '秃' not in raw:
                colors.update(color for key, color in mapping.items() if key in raw)
    return {cid: [next(iter(values)), cid in explicit] for cid, values in (candidates | explicit).items()
            if len(values) == 1}


def dispersion(coords):
    return float(np.var(coords, axis=0, ddof=0).sum())


def export_clusters(points):
    with (ROOT/'analysis/cluster_members.csv').open(encoding='utf-8-sig', newline='') as stream:
        labels = {}
        for row in csv.DictReader(stream):
            cid = int(row['character_id'])
            if cid in labels:
                raise ValueError(f'Duplicate cluster assignment: {cid}')
            labels[cid] = int(row['cluster'])
    if labels.keys() != {point[0] for point in points} or set(labels.values()) != set(range(1, max(labels.values())+1)):
        raise ValueError('Cluster assignments do not match map; rerun cluster.py')
    groups = {}
    with (ROOT/'analysis/clusters.csv').open(encoding='utf-8-sig', newline='') as stream:
        for row in csv.DictReader(stream):
            number, cid = int(row['cluster']), int(row['character_id'])
            group = groups.setdefault(number, dict(characters=int(row['characters']), works=int(row['works']),
                                                   terms=row['bigrams'], people=[]))
            if labels[cid] != number or int(row['rank']) != len(group['people']) + 1:
                raise ValueError(f'Invalid representative: {cid}')
            group['people'].append(dict(id=cid, name=row['name'], distance=float(row['distance']),
                                        work=int(row['anime_ids'].split(' | ')[0]), title=row['titles'].split(' | ')[0]))
    data = [groups[n] for n in sorted(set(labels.values()))]
    Path('web/public/clusters.json').write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
    return [labels[point[0]] for point in points]


@threadpool_limits.wrap(limits=1)
def export():
    source = ROOT / 'analysis/characters.parquet'
    profiles = pq.read_table(source, columns=['character_id', 'vector']).to_pylist()
    vectors = np.array([row['vector'] for row in profiles], dtype=np.float64)
    projection = PCA(n_components=3, svd_solver='full')
    positions = projection.fit_transform(vectors)
    print('Explained variance:', projection.explained_variance_ratio_.sum())
    assert positions.shape == (len(profiles), 3) and np.isfinite(positions).all()
    embedding = UMAP(n_components=3, n_neighbors=30, min_dist=0.15, random_state=42,
                     n_jobs=1, verbose=True).fit_transform(vectors).astype(np.float64)
    assert embedding.shape == positions.shape and np.isfinite(embedding).all()
    centered = embedding - (embedding.min(axis=0) + embedding.max(axis=0)) / 2
    display = centered * (0.78 / np.linalg.norm(centered, axis=1).max())
    umap_xyz = np.rint(display * 100000).astype(int).tolist()
    names = {row['character_id']: row['name'] for row in rows('character','character_id','name')}
    colors = hair_colors()
    details = defaultdict(dict)
    for row in rows('character_attribute', 'character_id', 'field', 'raw'):
        values = details[row['character_id']].setdefault(row['field'], [])
        if row['raw'] not in values:
            values.append(row['raw'])
    points = []
    indices = {}
    for profile, xyz in zip(profiles, positions):
        cid = profile['character_id']
        indices[cid] = len(points)
        points.append([cid, names[cid], *np.rint(xyz*100000).astype(int).tolist(), *colors.get(cid, [None, False]), details[cid]])
    casts = defaultdict(list)
    roles = defaultdict(list)
    totals = defaultdict(int)
    for row in rows('anime_character','anime_id','character_id','role'):
        totals[row['anime_id']] += 1
        if row['character_id'] in indices:
            casts[row['anime_id']].append(indices[row['character_id']])
            roles[row['anime_id']].append(row['role'])
    works, ranking = [], []
    for row in rows('anime','anime_id','title','title_cn','year'):
        aid = row['anime_id']
        cast = casts.get(aid, [])
        original = dispersion(vectors[cast]) if cast else None
        projected = dispersion(positions[cast]) if cast else None
        nonlinear = dispersion(embedding[cast]) if cast else None
        if cast:
            works.append([row['title'], row['title_cn'], cast, roles[aid], row['year'],
                          original, projected, totals[aid], aid, nonlinear])
        ranking.append([aid, row['title'], row['year'], len(cast), totals[aid], original, projected, nonlinear])
    ranking.sort(key=lambda item: (item[5] is None, -(item[5] or 0), -item[3], item[0]))
    with source.with_name('variance.csv').open('w', newline='', encoding='utf-8-sig') as stream:
        writer = csv.writer(stream)
        writer.writerow(['anime_id','title','year','mapped','registered','variance_32d','variance_3d','variance_umap_3d'])
        writer.writerows(ranking)
    assert set(indices.values()) == {index for cast in casts.values() for index in cast}
    target = Path('web/public/map.json.gz')
    target.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps([points, works, umap_xyz, export_clusters(points)], ensure_ascii=False, separators=(',', ':'), allow_nan=False)
    target.write_bytes(gzip.compress(payload.encode(), mtime=0))
    print(len(points), len(works), sum(bool(point[5]) for point in points), sum(point[6] for point in points), target.stat().st_size)
    print(np.percentile(positions, [0, 1, 50, 99, 100], axis=0))


if __name__ == '__main__':
    export()