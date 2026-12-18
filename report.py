import json

import duckdb

from collect import FIELDS, OUT, ROOT


def report():
    db = duckdb.connect()
    for file in OUT.glob('*.parquet'):
        if file.stem != 'cast_features':
            db.read_parquet(str(file)).create_view(file.stem)
    db.execute('''
        create view labels as
        select anime_id,
            list(distinct trim(tag) order by trim(tag)) filter (where trim(tag) in
              ('奇幻','科幻','恋爱','日常','喜剧','冒险','悬疑','运动','音乐','剧情','推理','战斗','机战','历史','武侠')) genres,
            list(distinct trim(tag) order by trim(tag)) filter (where trim(tag) in
              ('校园','职场','异世界','未来','古代','现代','都市','历史','宇宙','末日','学校','江户','中世纪')) settings
        from anime_tag group by anime_id;
        create view traits as select character_id,
            list(distinct field order by field) fields,
            list(distinct raw order by raw) filter(where field='gender') gender_raw,
            list(distinct raw order by raw) filter(where field='occupation') occupation,
            list(distinct raw order by raw) filter(where field='affiliation') affiliation,
            list(distinct raw order by raw) filter(where field='school') school,
            list(distinct raw order by raw) filter(where field='hair_color') hair_color,
            list(distinct raw order by raw) filter(where field='eye_color') eye_color,
            list(distinct value order by value) filter(where field='height' and value is not null) height_cm,
            list(distinct value order by value) filter(where field='weight' and value is not null) weight_kg,
            list(distinct value order by value) filter(where field='age' and value is not null) age_years
        from character_attribute group by character_id;
        create view features as select anime.*, labels.* exclude(anime_id), role, character.*, traits.* exclude(character_id)
        from anime_character join anime using(anime_id) join character using(character_id)
        left join traits using(character_id) left join labels using(anime_id);
    ''')
    for table, keys in [('anime','anime_id'), ('character','character_id'), ('anime_character','(anime_id, character_id)'),
                        ('catalog','catalog_id'), ('features','(anime_id, character_id)')]:
        total, unique = db.execute(f'select count(*), count(distinct {keys}) from {table}').fetchone()
        if total != unique:
            raise ValueError(f'Duplicate keys in {table}')
    for table, key, parent, target in [
        ('anime_tag','anime_id','anime','anime_id'), ('anime_character','anime_id','anime','anime_id'),
        ('anime','catalog_id','catalog','catalog_id'),
        ('character_relation','related_id','character','character_id'),
        *((name,'character_id','character','character_id') for name in
          ['anime_character','character_relation','character_attribute','visual_mention'])
    ]:
        if db.sql(f'select 1 from {table} anti join {parent} on {table}.{key}={parent}.{target} where {table}.{key} is not null limit 1').fetchall():
            raise ValueError(f'Orphan ID in {table}.{key}')
    db.sql('select * from features order by anime_id, character_id').write_parquet(str(OUT/'cast_features.parquet'), compression='zstd')
    db.execute('''create view coverage as select anime.*, labels.genres, labels.settings,
        count(character_id) cast_size, count(height_cm) height_known, count(occupation) occupation_known
        from anime left join labels using(anime_id) left join features using(anime_id) group by all''')
    db.sql('select * from coverage order by anime_id').write_csv(str(ROOT/'coverage.csv'), header=True)
    db.sql('''select * from coverage qualify row_number() over
        (partition by year//10, platform order by md5(anime_id::varchar)) <= 5
        order by row_number() over (partition by year//10, platform order by md5(anime_id::varchar)),
        md5(anime_id::varchar) limit 100''').write_csv(str(ROOT/'sample.csv'), header=True)
    db.sql('''with groups as (
        select anime_id, 'decade' dimension, (year//10*10)::varchar category from coverage union all
        select anime_id, 'genre', unnest(genres) from coverage union all
        select anime_id, 'done', case when done is null then null when done<100 then '<100'
            when done<1000 then '100-999' else '1000+' end from coverage)
        select dimension,category,count(distinct anime_id) works,
            count(distinct anime_id) filter(where character_id is not null) with_cast,
            count(character_id) appearances, count(height_cm) height_known, count(occupation) occupation_known,
            count(hair_color) hair_known, count(eye_color) eye_known
        from groups left join features using(anime_id) group by all order by 1,2''').write_csv(str(ROOT/'groups.csv'), header=True)
    counts = {file.stem: db.read_parquet(str(file)).count('*').fetchone()[0] for file in OUT.glob('*.parquet')}
    counts['with_cast'], counts['matched'], counts['with_genres'], counts['with_settings'] = db.sql('''
        select count(*) filter(where cast_size>0), count(catalog_id), count(genres), count(settings) from coverage''').fetchone()
    counts['missing_fraction'] = {field: round(1 - known / counts['character'], 5) for field, known in
        db.sql('select field,count(distinct character_id) from character_attribute group by field').fetchall()}
    for field in FIELDS:
        counts['missing_fraction'].setdefault(field, 1.0)
    result = json.dumps(counts, indent=2, sort_keys=True)
    (ROOT/'quality.json').write_text(result)
    print(result)


if __name__ == '__main__':
    report()