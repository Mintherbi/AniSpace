import base64
import gzip
import json
from pathlib import Path

import gudhi
import numpy as np
import pyarrow.parquet as pq
from scipy.cluster.hierarchy import leaves_list, linkage
from scipy.spatial.distance import pdist, squareform
from threadpoolctl import threadpool_limits

from collect import ROOT

BINS = 20
DRAWS = 99


def topology(matrix):
    tree = gudhi.RipsComplex(distance_matrix=matrix).create_simplex_tree(max_dimension=1)
    if len(matrix) > 40:
        tree.collapse_edges(nb_iterations=2)
    tree.expansion(2)
    tree.persistence(persistence_dim_max=tree.dimension() == 1)
    return tree.persistence_intervals_in_dimension(1)


def measure(points, observed=False):
    distances = pdist(points).clip(0, 2)
    matrix = squareform(distances)
    np.fill_diagonal(matrix, np.inf)
    nearest = matrix.min(axis=1)
    np.fill_diagonal(matrix, 0)
    hierarchy = linkage(distances, method='single')
    mst = hierarchy[:, 2]
    centered = points - points.mean(axis=0)
    gram = centered.T @ centered
    variance = np.trace(gram) / len(points)
    effective = np.trace(gram)**2 / np.square(gram).sum() if variance else 0.
    metrics = [variance, distances.mean(), nearest.mean(), effective, mst.sum()]
    cycles = topology(matrix) if observed or len(points) <= 40 else None
    if len(points) <= 40:
        metrics.append((cycles[:, 1] - cycles[:, 0]).sum())
    hist = np.array([np.histogram(values, bins=BINS, range=(0,2))[0] / len(values)
                     for values in (distances, nearest)])
    if not observed:
        return metrics, hist
    order = leaves_list(hierarchy)
    spectrum = np.linalg.eigvalsh(gram)[::-1].clip(min=0)
    if variance:
        spectrum /= spectrum.sum()
    packed = np.rint(matrix[np.ix_(order, order)] * 127.5).astype('uint8')
    return dict(metrics=metrics, spectrum=spectrum, hist=hist, mst=mst, cycles=cycles, order=order.tolist(),
                eccentricity=matrix.sum(axis=1)/(len(points)-1),
                heat=base64.b64encode(packed.tobytes()).decode())


def baseline(vectors, size):
    rng = np.random.default_rng([42, size])
    samples = [measure(vectors[rng.choice(len(vectors), size, replace=False)]) for _ in range(DRAWS)]
    metrics, hist = zip(*samples)
    return dict(mean=np.mean(metrics, axis=0), sd=np.std(metrics, axis=0, ddof=1), hist=np.mean(hist, axis=0),
                samples=np.array(metrics))


@threadpool_limits.wrap(limits=1)
def generate(points, works):
    profiles = pq.read_table(ROOT/'analysis/characters.parquet', columns=['character_id','vector']).to_pylist()
    lookup = {row['character_id']: row['vector'] for row in profiles}
    vectors = np.array([lookup[row[0]] for row in points])
    assert np.allclose(np.linalg.norm(vectors, axis=1), 1)
    null, stats = {}, {}
    for work in works:
        cast = work[2]
        size = len(cast)
        if size < 2:
            continue
        if size not in null:
            null[size] = baseline(vectors, size)
        entry = measure(vectors[cast], observed=True)
        samples = null[size]['samples']
        entry['percentiles'] = 100 * ((samples < entry['metrics']).mean(axis=0)
                          + 0.5 * (samples == entry['metrics']).mean(axis=0))
        assert np.isclose(entry['metrics'][0], work[5])
        entry['ids'] = [points[index][0] for index in cast]
        stats[work[8]] = entry
    for reference in null.values():
        del reference['samples']
    payload = dict(stats=stats, null=null, draws=DRAWS)
    data = json.dumps(payload, default=lambda array: array.round(7).tolist(), allow_nan=False, separators=(',', ':'))
    target = Path('web/public/plots.json.gz')
    target.write_bytes(gzip.compress(data.encode(), compresslevel=6, mtime=0))
    print('Analyzed works:', len(stats), 'Sizes:', len(null), 'Bytes:', target.stat().st_size)


if __name__ == '__main__':
    with gzip.open('web/public/map.json.gz') as stream:
        points, works, *_ = json.load(stream)
    generate(points, works)