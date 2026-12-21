# Ani-Character Dynamics

개인 연구용 작품별 캐릭터 구성 데이터. `data/parquet/cast_features.parquet` 한 행은 Bangumi 작품 하나에 등록된 캐릭터 한 명이다. 애니메이션 전체가 대상이라 일본 외 제작물과 성인 대상 항목도 포함된다. `nsfw`는 원천 표시이지 보증이 아니다.

## 실행

Python 3.11 이상. 프로젝트 루트에서 실행한다. 원본과 결과는 Git에서 제외된다. 첫 실행은 인터넷과 원본 약 540 MB 외에 결과 저장 공간이 필요하다.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -e '.[test]'
.venv/bin/python collect.py
.venv/bin/python report.py
.venv/bin/python analyze.py
.venv/bin/python -m pytest -q
```

## 데이터 읽기

```python
import duckdb

print(duckdb.sql("""
    SELECT anime_id, title, count(*) AS cast_size,
           count(*) FILTER (WHERE role='main') AS main_count,
           count(height_cm) AS with_height
    FROM 'data/parquet/cast_features.parquet'
    WHERE nsfw = false
    GROUP BY anime_id, title HAVING count(*) >= 5
    ORDER BY cast_size DESC LIMIT 20
"""))
```

`data/parquet/` 테이블:

- `anime`: Bangumi type 2. `anime_id`는 subject ID, `platform`은 원천 코드, `done`은 시청 완료 등록 수다. `match_status`는 보조 카탈로그 매칭 결과다. `no_bridge`는 교차 ID 부재, `ambiguous`는 일대일 아님, `no_unique_catalog_id`는 MAL 단일 ID로 연결할 카탈로그 행이 없음이다.
- `character`: role 1 캐릭터만 포함. 기체·조직 등 및 미확인 ID 제외. `anime_character`: 작품별 역할 main/support/guest. 충돌은 `role_codes`를 보존하고 역할은 null. 등록되지 않은 출연진은 관측 불가다.
- `character_attribute`: 인포박스 단일 행에서 읽은 필드, 원본 키, 값과 정규화 수치. 다중 시점은 원문 유지. `cast_features`의 수치는 목록이며 단위는 cm, kg, 년이다. 원자료는 팬 편집 정보로 공식 설정을 보증하지 않는다.
- `character_relation`: 양 끝이 수집 캐릭터인 관계. `relation_type`은 [Bangumi 코드](https://github.com/bangumi/common)이며 특정 작품 속 관계로 단정하지 않는다. `visual_mention`: 설명에서 추출한 색상 후보와 문자 오프셋. 다른 인물 묘사나 오탐이 가능해 통합표에서 제외했다.
- `anime_tag`: 사용자 및 메타 태그. `genres`와 `settings`는 보고서 코드의 제한된 중국어 사전과 일치한 작품 태그로 서로 중첩 가능하다. `catalog`는 보조 작품 목록이며 `catalog_id`는 고정 버전 내 행 번호다. 제작사와 추가 배경 태그는 이 키로 연결한다.
- `source_manifest`: 원본별 URL, 캐시 시각, SHA-256과 권리 정보. [Bangumi Archive](https://github.com/bangumi/Archive) 2026-12-15 공식 배포본은 [저작권 선언 및 개발자 약관](https://bgm.tv/about/copyright) 참조. 작품·캐릭터 정보에는 CC BY-SA 3.0이 명시되어 있으나 제3자 저작물과 플랫폼 데이터 제공에는 별도 제한이 있어 실제 지도 파일은 배포하지 않는다. [Anime Offline Database](https://github.com/manami-project/anime-offline-database/releases/tag/2026-27) by manami-project는 ODbL 1.0 + DbCL 1.0. [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) 구조화 데이터는 CC0. P4086과 P5732 연결만 사용하며 `data/raw/ids.json`에 쿼리와 결과를 보존한다. 이 파일을 지우면 최신 결과로 바뀔 수 있다. 이미지와 임베딩은 포함하지 않는다.

## 품질과 해석

`data/quality.json`은 고유 캐릭터 기준 원문 속성 결측률이다. 수치화 성공률과 다르다. `data/coverage.csv`는 출연 기록 없는 작품도 포함한다. `data/sample.csv`는 연대·플랫폼별 최대 5개씩 뽑은 100개 검토 표본이며 대표성 있는 무작위 표본은 아니다. `data/groups.csv`는 연대, 장르, 시청 완료 수별 작품과 출연 건수 기준 관측 수다. 다중 장르의 합계는 중복된다.

잠재공간에는 작품명, 작품 ID, 장르, 배경 등을 입력하지 않고 나중에 비교 변수로 붙이는 편이 좋다. 결측을 0으로 바꾸지 말고, 동일 캐릭터의 시즌 간 반복과 인기작의 높은 등록률을 고려한다. 작품별 관찰 분포는 제작자의 선택 의도나 시간에 따른 상태 전이를 직접 보여주지 않는다.

## 3D 캐릭터 지도

지도 상단의 **About**(`?about=1`)에서 군집 색상을 선택하면 군집 규모, 특징 문자 쌍과 대표 캐릭터를 확인할 수 있다. 카드에는 중심 거리와 출연작 한 편(작품 ID 오름차순 첫 항목)을 표시한다. `export_map.py`가 두 군집 CSV에서 `web/public/clusters.json`을 만들고 `build:cloud`가 `assets/clusters.json`으로 복사한다. 이름과 작품명은 포함하지만 사진은 저장하지 않는다. 선택한 군집의 대표 ID로 Bangumi에 공개 프로필과 사진을 요청하며 비공개·성인 표시 프로필은 불러온 내용을 표시하지 않는다.

[GitHub Pages](https://mintherbi.github.io/AniSpace/)는 색상 범례가 접힌 3D 지도로 시작한다. 상단 **About** 옆 돋보기로 작품 검색을 연다. 검색 시 작품명을 Bangumi 공식 API로 보내며, 작품을 선택하면 해당 작품의 캐릭터 이름과 배역을 조회한다. 출처는 [Bangumi Wiki 기여자](https://bgm.tv/about/copyright), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)이며 이름·배역·프로필을 발췌해 표시한다. 사진의 권리는 원저작자에게 있다. `?local`에 직접 접속해 `web/public/map.json.gz`를 선택하면 브라우저 메모리에서만 처리하며 사진을 요청하지 않는다.

작품 검색과 지도는 [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing)(CC0)의 Bangumi 작품 ID(P5732)와 캐릭터 ID(P6296)에 연결된 한국어·영어·일본어 표기를 `web/titles.json`, `web/characters.json`에서 읽는다. 공식 배급명과 다를 수 있으며 해당 언어 표기가 없으면 원문을 표시한다. 공개 지도에서 캐릭터를 선택하면 Bangumi API로 애니메이션 출연작도 조회한다. 로컬 지도에서는 표시 언어와 관계없이 원문과 등록된 번역 이름·제목으로 검색할 수 있다.

Settings → Pages → Source를 **GitHub Actions**로 설정한다. 3D 빌드 후 `web/dist/`의 `index.html`, `assets/`, `cloud.json.gz`를 루트에 반영해 `main`에 푸시하면 이 세 항목만 배포한다. 수동 재배포는 Actions → Deploy AniSpace to GitHub Pages → Run workflow에서 실행한다. `npm run build --prefix web`은 검색 전용 빌드다. 빌드에서는 `web/public/` 전체를 복사하지 않는다.

3D 지도는 로컬 지도를 생성한 뒤 `npm run build:cloud --prefix web`으로 빌드한다. `web/dist/cloud.json.gz`의 `rows`는 `[Bangumi 캐릭터 ID, PCA x, y, z, UMAP x, y, z, 머리색]`, `casts`는 좌표가 있는 작품별 점 번호 묶음, `subjectIds`는 같은 순서의 Bangumi 작품 ID다. 작품명은 포함하지 않으며 ID로 원본 조회가 가능하므로 익명 데이터가 아니다. 점을 선택하면 표시 중인 공동 출연진을 중복 없이 연결하고 Bangumi API에서 프로필과 사진을 요청한다. 사진 로드 후 투명도로 가중한 sRGB 채널별 평균색을 머리색 모드에만 반영하며 이 브라우저의 로컬 저장소에 ID별 색상 코드만 저장한다. 작품 검색은 `?search`, 외부 조회 없는 파일 열기는 `?local`을 사용한다.

기본 색상은 군집이다. 로컬 지도의 네 번째 배열과 공개 지도의 `clusters`에 점 순서대로 1부터 시작하는 군집 번호를 저장한다. 범례에서 군집별로 필터링하거나 머리색 모드로 전환할 수 있다. 군집 정보가 없는 이전 로컬 파일에서는 군집 기능이 표시되지 않는다.

캐릭터를 선택하면 왼쪽에 프로필이 열리고 하단에 출연작별 점구름이 표시된다. 점구름은 선택 당시의 카메라 각도와 좌표계를 사용하며 작품별로 배율을 조정한다. 민트색 테두리는 선택한 캐릭터다. 작품이 많으면 가로로 스크롤할 수 있다. **군집 분포** 탭의 히트맵은 필터와 관계없이 좌표가 있는 출연진 전체를 기준으로 모든 군집의 인원(0명 포함)을 표시한다. 각 칸의 작은 점은 지도 군집 색상이다. 0명은 연한 회색이고 해당 작품의 최대 군집 인원에 가까울수록 민트색이 진해진다. 민트색 테두리는 선택한 캐릭터의 군집이다. 마우스를 올리면 군집 번호를 볼 수 있다.

점구름 옆의 히스토그램은 좌표가 있는 캐릭터가 2명 이상인 전체 작품의 분산 분포다. 가로축은 0부터 해당 좌표계의 최대 분산까지, 막대 높이는 구간별 작품 수다. 민트색 선과 숫자는 해당 작품의 분산을 나타낸다. 공개 지도의 `variances`는 `casts`와 같은 순서로 `[PCA 3D 분산, UMAP 3D 분산]`을 저장한다.

분석 완료 후 루트에서 아래 명령을 실행한다. 생성 데이터는 Git에서 제외되며 로컬 연구용이다. 개발 서버의 기본 화면에서는 캐릭터 선택 시 Bangumi API에 사진을 요청한다.

```sh
.venv/bin/python cluster.py
.venv/bin/python export_map.py
npm ci --prefix web
web/node_modules/.bin/vite web --host 127.0.0.1
```

32차원 설명 벡터를 PCA 3축으로 투영한다. 드래그로 회전하고 휠이나 핀치로 확대한다. 점에 마우스를 올리거나 탭하면 지도에 있는 공동 출연진이 연결된다. 클릭으로 고정하고 빈 공간을 누르면 해제된다. 원문 캐릭터명과 작품명으로 검색할 수 있다. 머리색은 인포박스를 우선하며 단일 색상 후보만 표시한다. 작고 흐린 회색 점은 머리색 미확인이다.

### 작품별 분산 순위

지도 내보내기가 `data/analysis/variance.csv`도 생성한다. 주연뿐 아니라 좌표가 있는 모든 등록 배역을 캐릭터당 한 번씩 사용한다. 각 작품에서 좌표별 모집단 분산을 합한 값은 작품 중심까지의 평균 제곱 유클리드 거리와 같다. `variance_32d`는 원본 설명 벡터, `variance_3d`는 반올림 전 지도 좌표 기준이다. 0명은 결측, 1명은 0으로 기록하고 웹 순위는 2명 이상만 제공한다. 기본 정렬은 원본 분산 내림차순이고 동률은 좌표 인원 내림차순, 작품 ID 오름차순이다. `mapped`와 `registered`의 차이가 크면 일부 캐릭터만 반영된 결과다. 아래의 주연 전용 무작위 비교와는 대상 및 지표가 다르다.

색상 기준은 머리색, 성별, 전체 출연 작품 수, 배역이다. 전체 지도에서는 주연, 조연, 카메오 순으로 우선하며 작품 선택 시 해당 작품의 배역만 사용한다. 색상 필터는 분산을 다시 계산하지 않는다.

## 하단 그래프

지도 데이터 생성 후 `.venv/bin/python cast_stats.py`를 실행한 다음 `npm run build:cloud --prefix web`으로 빌드한다. 지도와 분석 자료를 함께 갱신한다. `assets/plots.json.gz`는 분석 탭을 열 때 내려받으며 원본 설명문이나 벡터 대신 캐릭터 ID, 거리 행렬과 통계량을 포함한다. 개요는 현재 3D 투영 기준이고 나머지는 모든 배역의 좌표 보유자(2명 이상) 기준 원본 32D 분석이다.

- 기하: 쌍·최근접 거리 구간별 비율, 개인별 평균 거리(오름차순), 작품 내 공분산의 고유값 비율과 참여비. 중복점만 있으면 유효 차원과 비율을 0으로 표시한다.
- 상호작용: 0~2 거리 구간별 관측 비율 / 무작위 평균 비율(RDF). 분모가 0이면 제외한다. 단일 연결 군집 순서의 히트맵은 8비트로 양자화한 거리다. 히트맵의 ID는 Bangumi 캐릭터 ID다.
- 위상: Rips 필트레이션의 유한 H0 병합(파랑, MST 간선), H1 구간(민트), 바코드와 MST 간선 길이. 무한 H0는 제외하고 중복 점의 0 길이 병합은 MST에 포함한다.
- 통계: 지도 전체의 고유 캐릭터 중 같은 인원수를 균등 비복원 추출한 99개 조합(시드 42와 인원수)과 비교한다. Z는 표본 표준편차가 0이면 표시하지 않는다. 백분위는 동률의 절반을 포함한다. H1 무작위 비교는 40명 이하에서만 계산하며 실제 H1은 전체 작품에서 계산한다. 연대·장르·역할을 통제하지 않은 탐색적 비교이며 아래 주연 전용 모형과 구분한다.

## 작품 간 캐릭터 군집

`analyze.py` 실행 후 `.venv/bin/python cluster.py`를 실행한다. `data/analysis/cluster_members.csv`는 설명 벡터가 있는 고유 캐릭터별 군집, 중심까지의 거리, 출연작 ID와 제목(같은 순서)이다. `clusters.csv`는 군집별 인원·고유 작품 수와 중심에 가까운 순서로 뽑은 대표 최대 5명이다. 먼저 뽑힌 대표와 출연작이 하나라도 겹치면 건너뛴다. 시리즈까지 분리하지는 않는다. `bigrams`는 전체 대비 군집 내 설명문 출현율 차이가 큰 문자 쌍으로, 성격 라벨이 아니다.

32차원 단위 벡터에 주연·조연·게스트 비율(평균 중심화 ×0.25), 성별(남 −0.15, 여 +0.15, 기타·미상 0), 키·체중·나이(단일 값만 중앙값 기준 사분위 범위로 나누고 ±2로 제한 후 ×0.1)를 붙인다. 결측은 중심값으로 두며 가중치는 탐색용이다. 작품 ID·장르·관계 수는 입력하지 않는다. K-means(시드 42, 초기화 5회)의 8·12·16·24·32개 후보 중 동일한 4천 명 표본에서 평균 실루엣이 가장 높은 결과를 저장한다. 언어·문체별로도 묶이므로 대표와 원문을 함께 확인한다.

## 작품 배치 분석

`data/analysis/characters.parquet`는 고유 캐릭터별 설명문 좌표다. 원문에서 알려진 이름과 제목(두 글자 이상)을 제거한 뒤 공백 제외 30자 이상인 설명에 문자 2그램 TF-IDF와 32차원 Truncated SVD를 적용하고 단위 벡터로 만든다. 관계망의 `recorded_degree`는 방향과 중복을 무시한 이웃 수로 좌표에 섞지 않는다. 0은 등록 관계가 없다는 뜻이다. 좌표가 이미 있고 원본과 설정이 그대로라면 `analyze.py --reuse-vectors`로 비교만 반복한다.

`works.csv`는 연도·플랫폼이 알려지고 등록 주연의 80% 이상이 좌표를 가지며 사용 가능한 주연이 4~20명인 작품 대상이다. 같은 10년대·플랫폼의 좌표가 있는 고유 주연 집합이 사용 인원의 5배 이상이어야 한다. 실제 인물도 후보에 포함한다. 작품별 시드로 같은 인원을 비복원 균등 추출한 조합 199개와 비교한다.

- `distance`: 모든 쌍의 평균 유클리드 거리. `effective_dim`: 중심화한 좌표의 분산 고윳값으로 계산한 참여비. `h1`: Vietoris-Rips 필트레이션의 1차 지속 구간 길이 합이다. 0은 검출된 고리가 없다는 의미다.
- `_null`은 무작위 평균, `_p`는 양측 순위 확률(양쪽 꼬리 중 작은 값에 2를 곱함), `_q`는 지표별 전체 작품에 적용한 Benjamini-Hochberg 보정값이다. 최소 p는 0.01이며 시리즈 간 의존성이 있어 탐색용이다.
- `gibbs.csv`는 전체와 20작품 이상 장르별로 관측 조합 하나와 대조 조합 199개 중 선택 확률이 `exp(beta * distance)`에 비례한다고 놓은 조건부 로짓 추정치다. 계수 범위는 [-100, 100]. 음수는 더 가까운 배치를 뜻한다. 장르 중복을 허용하며 대조군은 장르로 제한하지 않는다. 개별 캐릭터의 선호와 상호작용을 분리한 인과 모형은 아니다.

이 좌표는 성격·동기나 영상 외형을 측정하지 않는다. 언어, 편집 문체, 설명 길이, 등장인물 별칭과 세계관 용어가 남아 작품 내 거리를 줄일 수 있다. 국가·장르·프랜차이즈를 통제하지 않았으며 설명이 부족한 작품에는 일반화할 수 없다.