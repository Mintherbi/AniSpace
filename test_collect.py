from collect import attributes, crosswalk, mentions


def test_cluster_representatives_exclude_shared_seasons():
    from cluster import representatives

    rows = [{'works': works} for works in ([1, 2], [2, 3], [3], [1, 4], [5])]
    assert representatives(rows, [0, 1, 2, 3, 4]) == [0, 2, 4]


def test_units_and_ambiguous_values():
    rows = list(attributes(7, '|身高=1.7m\n|体重=55kg\n|年龄=16岁\n|身高=178cm→181cm\n|体重=50\n|所属=\n|学校=不明'))
    assert [row['value'] for row in rows] == [170, 55, 16, None, None]
    assert rows[3]['raw'] == '178cm→181cm'


def test_no_ambiguous_bridge():
    works = [dict(mal_id=1, catalog_id=101)]
    rows = [dict(mal='1', work='Q1', bgm='5')]
    assert crosswalk(works, rows)[5] == ('Q1', 101, 'matched')
    for extra in [dict(mal='1', work='Q2'), dict(mal='2', work='Q1', bgm='5'),
                  dict(mal='2', work='Q2', bgm='5'), dict(mal='1', work='Q1', bgm='6')]:
        assert crosswalk(works, rows + [extra])[5][2] == 'ambiguous'


def test_mentions_separate_from_attributes():
    text = '黑发和蓝色的眼睛'
    assert [row['color'] for row in mentions(8, text)] == ['black', 'blue']
    assert not list(attributes(8, text))


def test_square_persistence_and_distance():
    from math import sqrt
    from numpy.testing import assert_allclose
    from analyze import geometry

    square = [[0, 0], [1, 0], [1, 1], [0, 1]]
    assert_allclose(geometry(square), [(4 + 2*sqrt(2))/6, sqrt(2)-1])
    assert_allclose(geometry([[0, 0]]*4), [0, 0])


def test_gibbs_sign():
    import numpy as np
    from analyze import gibbs_beta

    distances = np.array([[0., 1.], [0., 1.], [1., 0.]])
    np.testing.assert_allclose(gibbs_beta(distances), -np.log(2), atol=1e-5)


def test_cast_charts():
    import numpy as np
    from cast_stats import measure

    square = measure(np.array([[0, 0], [1, 0], [1, 1], [0, 1]]), observed=True)
    np.testing.assert_allclose(square['spectrum'], [.5, .5])
    np.testing.assert_allclose(square['mst'], [1, 1, 1])
    np.testing.assert_allclose(square['cycles'], [[1, np.sqrt(2)]])
    np.testing.assert_allclose(square['hist'].sum(axis=1), [1, 1])
    np.testing.assert_allclose(square['eccentricity'], square['metrics'][1])
    pair = measure(np.zeros((2, 32)), observed=True)
    assert pair['metrics'] == [0]*6 and not pair['cycles'].size