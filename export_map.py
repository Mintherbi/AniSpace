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
    payload = json.dumps([points, works, umap_xyz], ensure_ascii=False, separators=(',', ':'), allow_nan=False)
    target.write_bytes(gzip.compress(payload.encode(), mtime=0))
    print(len(points), len(works), sum(bool(point[5]) for point in points), sum(point[6] for point in points), target.stat().st_size)
    print(np.percentile(positions, [0, 1, 50, 99, 100], axis=0))


if __name__ == '__main__':
    export()