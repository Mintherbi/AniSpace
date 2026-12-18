import hashlib
import json
import re
import shutil
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from zipfile import ZipFile

import duckdb
import pyarrow as pa
import pyarrow.parquet as pq

ROOT = Path('data')
RAW = ROOT / 'raw'
URL = 'https://github.com/manami-project/anime-offline-database/releases/download/2026-27/anime-offline-database.jsonl'
SHA = '8a63189782176fe19e00eca275288ba855ce54d6cb4d7ae97ec71450f861b1aa'
HEADERS = {'User-Agent': 'AniCharacterDynamics/0.1 (local academic dataset; macOS)'}
BGM = 'https://github.com/bangumi/Archive/releases/download/archive/dump-2026-12-15.210342Z.zip'
BGM_SHA = '3a537c772b25d7a8c2d5e7d9805a9034106986c2533ec4af6c5e41f0c12aee65'


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def download(filename, url, expected):
    RAW.mkdir(parents=True, exist_ok=True)
    path = RAW / filename
    if not path.exists():
        temp = path.with_suffix('.part')
        with urlopen(Request(url, headers=HEADERS), timeout=120) as response, temp.open('wb') as output:
            shutil.copyfileobj(response, output)
        if digest(temp) != expected:
            raise ValueError(f'Unexpected release digest: {digest(temp)}')
        temp.replace(path)
    elif digest(path) != expected:
        raise ValueError('Corrupt cache: ' + str(path))
    return path


def records(archive, filename):
    with archive.open(filename) as stream:
        for line in stream:
            yield json.loads(line)


def catalog():
    path = download('anime.jsonl', URL, SHA)
    with path.open(encoding='utf8') as stream:
        metadata = json.loads(next(stream))
        works = []
        for index, line in enumerate(stream, 1):
            item = json.loads(line)
            ids = [int(match[1]) for url in item['sources']
                   if (match := re.fullmatch(r'https://(?:www\.)?myanimelist.net/anime/(\d+)/?', url))]
            works.append(dict(catalog_id=index, mal_id=ids[0] if len(ids) == 1 else None, mal_ids=ids,
                              title=item['title'], year=item['animeSeason'].get('year'),
                              format=item['type'], studios=item['studios'], sources=item['sources'],
                              tags=item['tags']))
    return metadata, works


WD = 'https://query.wikidata.org/sparql'
QUERY = 'SELECT DISTINCT ?work ?mal ?bgm WHERE { ?work wdt:P4086 ?mal . OPTIONAL { ?work wdt:P5732 ?bgm } }'
FIELDS = {
    'gender': '性别 性別', 'age': '年龄 年齢 年齡', 'birthday': '生日 誕生日',
    'height': '身高 身長', 'weight': '体重 體重', 'blood_type': '血型 血液型',
    'hair_color': '发色 髮色 髪色 髪の色', 'eye_color': '瞳色 眼睛颜色 瞳の色 眼色',
    'hair_style': '发型 髪型 髮型', 'occupation': '职业 職業', 'school': '学校 學校',
    'affiliation': '所属 所屬 所属组织 所属団体 所属单位', 'origin': '出身 出身地 故乡',
    'species': '种族 種族', 'personality': '性格', 'identity': '身份 身分',
    'family': '家族 家人 家庭成员 亲属 父亲 母亲 兄弟 姐妹',
}
KEYS = {key: field for field, names in FIELDS.items() for key in names.split()}
UNITS = {'height': {'cm': 1, '厘米': 1, '公分': 1, 'm': 100, '米': 100},
         'weight': {'kg': 1, '公斤': 1, '千克': 1}, 'age': {'': 1, '岁': 1, '歳': 1, '歲': 1}}
OUT = ROOT / 'parquet'
COLORS = {'黑': 'black', '黒': 'black', '白': 'white', '银': 'silver', '銀': 'silver',
          '金': 'gold', '红': 'red', '赤': 'red', '紅': 'red', '蓝': 'blue', '藍': 'blue',
          '紫': 'purple', '绿': 'green', '緑': 'green', '綠': 'green', '棕': 'brown',
          '茶': 'brown', '粉': 'pink', '灰': 'gray', '橙': 'orange', '黄': 'yellow'}
COLOR_PATTERN = re.compile(f'([{"".join(COLORS)}])色?[的の]?(?:长|短|長)?(头发|頭髮|髪|发|髮|眼睛|瞳孔|瞳|双眼|両目)')


def mentions(cid, summary):
    for match in COLOR_PATTERN.finditer(summary):
        if match[2] == '发' and summary[match.end():match.end()+1] in ('现', '生', '展', '出', '光'):
            continue
        field = 'hair_color' if match[2][-1] in '发髪髮' else 'eye_color'
        yield dict(character_id=cid, field=field, color=COLORS[match[1]], phrase=match[0], offset=match.start())


def query(name, text):
    path = RAW / name
    if not path.exists():
        url = WD + '?' + urlencode({'query': text, 'format': 'json'})
        with urlopen(Request(url, headers=HEADERS), timeout=90) as response:
            payload = json.load(response)['results']['bindings']
        if not payload:
            raise ValueError('Empty Wikidata result')
        temp = path.with_suffix('.tmp')
        temp.write_text(json.dumps(dict(query=text, rows=payload)))
        temp.replace(path)
    saved = json.loads(path.read_text())
    if saved['query'] != text:
        raise ValueError(f'Query changed; move {path} before refreshing')
    return [{key: val['value'].rsplit('/', 1)[-1] for key, val in row.items()} for row in saved['rows']]


def crosswalk(works, rows):
    by_mal, by_bgm, by_work = defaultdict(set), defaultdict(set), defaultdict(set)
    for row in rows:
        item = row['work']
        by_work[item].add((row['mal'], row.get('bgm')))
        by_mal[row['mal']].add(item)
        if 'bgm' in row:
            by_bgm[row['bgm']].add(item)
    lookup = {str(work['mal_id']): work['catalog_id'] for work in works if work['mal_id']}
    result = {}
    for bgm, items in by_bgm.items():
        if not bgm.isdecimal():
            continue
        link = (None, None, 'ambiguous')
        if len(items) == 1:
            item = next(iter(items))
            if len(by_work[item]) == 1:
                mal, _ = next(iter(by_work[item]))
                if len(by_mal[mal]) == 1:
                    link = (item, lookup.get(mal), 'matched' if mal in lookup else 'no_unique_catalog_id')
        result[int(bgm)] = link
    return result


def attributes(character_id, text):
    for key, raw in re.findall(r'^\|[ \t]*([^=\n]+)=(.*)$', text, re.M):
        key, raw = key.strip(), raw.strip()
        if key not in KEYS or raw in ('', '{', '?', '未知', '不明', '-', '无'):
            continue
        field = KEYS[key]
        value = None
        match = re.fullmatch(r'(\d+(?:\.\d+)?)\s*([a-z\u4e00-\u9fff]*)', raw.lower())
        if match and match[2] in UNITS.get(field, {}):
            value = float(match[1]) * UNITS[field][match[2]]
        yield dict(character_id=character_id, field=field, source_key=key, raw=raw, value=value,
                   unit={'height': 'cm', 'weight': 'kg', 'age': 'years'}.get(field) if value is not None else None)


def save(name, rows):
    if not rows:
        raise ValueError('Empty table: ' + name)
    pq.write_table(pa.Table.from_pylist(rows), OUT / (name + '.parquet'), compression='zstd')


def build():
    OUT.mkdir(parents=True, exist_ok=True)
    metadata, works = catalog()
    save('catalog', works)
    links = crosswalk(works, query('ids.json', QUERY))
    del works
    anime, tags, cast, characters, traits = {}, [], {}, {}, []
    with ZipFile(download('bangumi.zip', BGM, BGM_SHA)) as archive:
        for row in records(archive, 'subject.jsonlines'):
            if row['type'] != 2:
                continue
            aid = row['id']
            qid, catalog_id, status = links.get(aid, (None, None, 'no_bridge'))
            date = row.get('date') or ''
            year = int(date[:4]) if date[:4].isdigit() and len(date) >= 4 and int(date[:4]) else None
            anime[aid] = dict(anime_id=aid, title=row['name'], title_cn=row['name_cn'], year=year,
                              platform=row['platform'], nsfw=row['nsfw'], done=(row.get('favorite') or {}).get('done'),
                              qid=qid, catalog_id=catalog_id, match_status=status)
            for tag in row.get('tags') or []:
                tags.append(dict(anime_id=aid, tag=tag['name'], source='user', votes=tag['count']))
            for tag in row.get('meta_tags') or []:
                tags.append(dict(anime_id=aid, tag=tag, source='meta', votes=None))
        save('anime', list(anime.values()))
        save('anime_tag', tags)
        del tags
        for row in records(archive, 'subject-characters.jsonlines'):
            pair = row['subject_id'], row['character_id']
            if pair[0] in anime:
                cast.setdefault(pair, set()).add(row['type'])
        wanted = {pair[1] for pair in cast}
        visual = []
        for row in records(archive, 'character.jsonlines'):
            cid = row['id']
            if cid in wanted and row['role'] == 1:
                characters[cid] = dict(character_id=cid, name=row['name'])
                traits.extend(attributes(cid, row.get('infobox') or ''))
                visual.extend(mentions(cid, row.get('summary') or ''))
        save('character', list(characters.values()))
        save('character_attribute', traits)
        del traits
        schema = pa.schema([('character_id', pa.int64()), ('field', pa.string()), ('color', pa.string()),
                            ('phrase', pa.string()), ('offset', pa.int64())])
        pq.write_table(pa.Table.from_pylist(visual, schema=schema), OUT / 'visual_mention.parquet')
        save('anime_character', [dict(anime_id=aid, character_id=cid, role_codes=sorted(codes),
                                      role={1:'main', 2:'support', 3:'guest'}.get(next(iter(codes))) if len(codes)==1 else None)
                                 for (aid, cid), codes in cast.items() if cid in characters])
        save('character_relation', [dict(character_id=row['person_id'], related_id=row['related_person_id'],
                                         relation_type=row['relation_type'], ended=row['ended'], spoiler=row['spoiler'])
                                    for row in records(archive, 'person-relations.jsonlines')
                                    if row['person_type']=='crt' and row['person_id'] in characters
                                    and row['related_person_id'] in characters])
    sources = [('anime.jsonl', URL, metadata['license']['name']), ('bangumi.zip', BGM, 'Official export; redistribution unverified'),
               ('ids.json', WD, 'CC0')]
    save('source_manifest', [dict(filename=name, url=url, license=license_name, sha256=digest(RAW/name),
                                  cached_at=datetime.fromtimestamp((RAW/name).stat().st_mtime, timezone.utc))
                             for name, url, license_name in sources])
    print(len(anime), len(characters), len(cast), len(wanted - characters.keys()))


if __name__ == '__main__':
    build()