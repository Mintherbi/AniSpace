import titles from './titles.json'
import characters from './characters.json'

const messages = {
  '대표 캐릭터':['Representative characters','代表キャラクター'],
  '중심 거리':['Distance to center','中心からの距離'],
  '특징 문자 쌍':['Distinctive character pairs','特徴的な文字ペア'],
  '군집 정보를 불러오지 못했습니다.':['Could not load clusters.','クラスタ情報を読み込めませんでした。'],
  '설명문과 배역·성별·키·체중·나이로 군집을 만들었습니다. 중심에 가까운 순서로 출연작이 겹치지 않는 캐릭터를 골랐습니다.':['Clusters use descriptions, roles, gender, height, weight and age. Representatives are picked by proximity to the center, excluding shared titles.','説明文、役柄、性別、身長、体重、年齢で分類し、出演作品が重ならないよう中心に近い順に選びました。'],
  '특징 문자 쌍은 다른 군집보다 자주 쓰인 표현입니다. 성격뿐 아니라 언어와 문체 차이도 반영됩니다.':['These character pairs are more frequent than average. They can reflect language and writing style as well as personality.','特徴的な文字ペアは全体より頻出する表現です。性格だけでなく言語や文体の違いも反映されます。'],
  '이름·작품·프로필 발췌. 사진과 프로필은 Bangumi에서 불러오며 사진의 권리는 원저작자에게 있습니다.':['Names, titles and profile excerpts. Photos and profiles load from Bangumi. Photos belong to their respective owners.','名前・作品・プロフィールを抜粋。画像とプロフィールはBangumiから取得します。画像の権利は各権利者に帰属します。'],
  '군집':['Cluster','クラスタ'],
  '군집별 색상으로 시작합니다. 점을 선택하면 Bangumi에 ID를 보내 사진 평균색을 이 브라우저에 저장하고 공동 출연진을 강조합니다.':['Colors show clusters by default. Selecting a point sends its ID to Bangumi, saves the average portrait color in this browser and highlights co-stars.','初期色はクラスタ別です。点を選ぶとIDをBangumiに送り、画像の平均色をこのブラウザに保存して共演者を強調します。'],
  '분산 분포':['Variance distribution','分散の分布'],
  '전체 작품 분산 분포 · 2명 이상 · 민트색은 이 작품':['Variance across titles with at least two mapped characters · Mint marks this title','座標のあるキャラクターが2人以上の全作品の分散分布 · ミント色はこの作品'],
  '출연작별 점구름':['Cast by title','作品別の点群'],
  '지도에 표시된 출연작이 없습니다.':['No mapped titles.','マップ上に出演作品がありません。'],
  '머리색으로 시작하며 미확인은 회색입니다. 점을 선택하면 Bangumi에 ID를 보내 사진 평균색을 이 브라우저에 저장하고 공동 출연진을 강조합니다.':['Points start with hair colors, gray if unknown. Selecting a point sends its ID to Bangumi, saves the average portrait color in this browser and highlights co-stars.','初期色は髪色で、不明な場合は灰色です。点を選ぶとIDをBangumiに送り、画像の平均色をこのブラウザに保存して共演者を強調します。'],
  '공개 프로필 없음':['No public profile','公開プロフィールなし'],
  '작품 검색':['Search anime','作品検索'],
  '작품명':['Anime title','作品名'],
  '검색':['Search','検索'],
  '작품명을 Bangumi에 보내 출연 캐릭터를 조회합니다.':['Send a title to Bangumi to look up its characters.','作品名をBangumiに送信し、登場キャラクターを検索します。'],
  '이름과 배역만 발췌':['Names and roles excerpted','名前と配役のみ抜粋'],
  '불러오는 중…':['Loading…','読み込み中…'],
  '등록된 캐릭터가 없습니다.':['No characters listed.','登録されたキャラクターはいません。'],
  'Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.':['Bangumi request failed. Try again later.','Bangumiへの問い合わせに失敗しました。しばらくしてから再試行してください。'],
  '내 지도 파일 열기':['Open local map','手元のマップを開く'],
  '지도 파일은 이 브라우저에서만 열리며 업로드되지 않습니다.':['The file opens in this browser only. It is not uploaded.','ファイルはこのブラウザ内だけで開き、アップロードされません。'],
  '언어':['Language','言語'], '3D 캐릭터 지도':['3D Character Map','3Dキャラクターマップ'],
  '3차원 캐릭터 지도':['3D character map','3Dキャラクターマップ'], '캐릭터 지도':['Character map','キャラクターマップ'],
  '캐릭터 또는 작품 검색':['Search characters or titles','キャラクター・作品を検索'], '검색 결과 없음':['No results','検索結果なし'],
  '데이터 정보':['About the data','データについて'], '지도 데이터':['Map data','マップデータ'],
  '작품별 분산 순위':['Cast variance ranking','作品別の分散ランキング'], '좌표 불러오는 중…':['Loading coordinates…','座標を読み込み中…'],
  '지도를 불러오지 못했습니다.':['Could not load the map.','マップを読み込めませんでした。'],
  '색상 기준':['Color by','色分け'], '머리색':['Hair color','髪色'], '성별':['Gender','性別'], '출연 작품 수':['Title count','出演作品数'], '배역':['Role','役割'], '범례':['Legend','凡例'],
  '확대':['Zoom in','拡大'], '축소':['Zoom out','縮小'], '시점 초기화':['Reset view','視点をリセット'], '자동 회전':['Auto-rotate','自動回転'],
  '캐릭터 정보':['Character details','キャラクター情報'], '닫기':['Close','閉じる'], '캐릭터 정보 닫기':['Close character details','キャラクター情報を閉じる'],
  '순위 닫기':['Close ranking','ランキングを閉じる'], '작품 중심까지의 평균 제곱 거리 · 전체 배역 기준':['Mean squared distance to the cast center · All roles','作品の重心からの平均二乗距離 · 全配役'],
  '분산 공간':['Coordinate space','座標空間'], '원본 32D':['Original 32D','元の32次元'], '지도 3D':['Map 3D','マップ3次元'],
  '최소 좌표 인원':['Minimum mapped cast','最小マップ人数'], '{n}명 이상':['{n}+ mapped','{n}人以上'],
  '순위':['Rank','順位'], '작품':['Title','作品'], '좌표 보유 인원 / 등록 인원':['Mapped / registered characters','座標あり / 登録人数'], '좌표/등록':['Mapped / All','座標/登録'], '분산 ↓':['Variance ↓','分散 ↓'],
  '이전 페이지':['Previous page','前のページ'], '다음 페이지':['Next page','次のページ'],
  '전체':['All','すべて'], '검정':['Black','黒'], '갈색':['Brown','茶'], '금색':['Gold','金'], '노랑':['Yellow','黄'], '주황':['Orange','オレンジ'], '빨강':['Red','赤'], '분홍':['Pink','ピンク'], '보라':['Purple','紫'], '파랑':['Blue','青'], '초록':['Green','緑'], '흰색':['White','白'], '은색':['Silver','銀'], '회색':['Gray','グレー'], '미확인':['Unknown','不明'],
  '주연':['Main','主役'], '조연':['Supporting','脇役'], '카메오':['Cameo','ゲスト'], '남성':['Male','男性'], '여성':['Female','女性'], '기타':['Other','その他'],
  '1편':['1 title','1作品'], '2~3편':['2–3 titles','2～3作品'], '4~9편':['4–9 titles','4～9作品'], '10편 이상':['10+ titles','10作品以上'],
  '나이':['Age','年齢'], '생일':['Birthday','誕生日'], '혈액형':['Blood type','血液型'], '키':['Height','身長'], '체중':['Weight','体重'], '눈 색':['Eye color','瞳の色'], '머리 모양':['Hairstyle','髪型'], '직업':['Occupation','職業'], '소속':['Affiliation','所属'], '학교':['School','学校'], '출신':['Origin','出身'], '종족':['Species','種族'], '신분':['Identity','身分'], '성격':['Personality','性格'], '가족':['Family','家族'],
  '캐릭터':['characters','人'], '작품 수':['titles','作品'], '좌표':['Mapped','座標あり'], '프로필':['profile','プロフィール'], '추정':['estimated','推定'],
  '함께 출연 {n}명':['Co-stars: {n}','共演者 {n}人'], '외 {n}편':['+{n} more','ほか{n}作品'], '출연작 {n}편':['Credits: {n}','出演作品 {n}件'],
  '사진 없음':['No photo','写真なし'], '프로필 사진':['profile photo','プロフィール画像'], '작품 · {n}명':['Title · Cast: {n}','作品 · {n}人'], '{n}편':['{n} titles','{n}作品'],
  '머리색은 프로필 명시 {a}명, 설명에서 추출한 후보 {b}명입니다. 후보는 오탐이 있을 수 있습니다. 미확인 {c}명은 작은 회색 점입니다.':['Hair color is listed for {a} characters and estimated from descriptions for {b}. Estimates may be incorrect. Small gray dots indicate {c} unknowns.','髪色はプロフィールに記載があるものが{a}人、説明文からの推定が{b}人です。推定には誤りがあり得ます。不明な{c}人は小さな灰色の点です。'],
  '좌표계':['Projection','座標系'],
  '32차원 설명 벡터를 PCA는 전체 분산, UMAP은 가까운 이웃 중심으로 표시합니다. 두 지도의 거리와 분산 수치는 직접 비교할 수 없습니다.':['PCA emphasizes overall variance in 32D description vectors, while UMAP emphasizes local neighborhoods. Distances and variances are not comparable across maps.','32次元の説明ベクトルをPCAは全体の分散、UMAPは近傍関係を重視して表示します。両マップの距離や分散の数値は直接比較できません。'],
  '선은 지도에 있는 캐릭터 중 한 작품 이상에 함께 등록된 상대를 나타냅니다. 캐릭터 간 친밀도나 실제 대화를 의미하지 않습니다.':['Lines connect characters listed in at least one shared title. They do not indicate closeness or dialogue.','線は同じ作品に登録されたキャラクター同士を結びます。親密さや実際の会話を示すものではありません。']
}

const selector = document.querySelector('#language')
const languages = ['en','ja','ko']
let locale = 'ko'
try { locale = localStorage.getItem('anispace.language') || locale } catch {}
if (!languages.includes(locale)) locale = 'ko'
export const format = value => value.toLocaleString(locale)
export const localizedTitle = (id, original) => titles[id]?.[locale] || original
export const characterName = (id, original) => characters[id]?.[locale] || original || `#${id}`
export const characterAliases = point => [point[1], ...Object.values(characters[point[0]] || {})]
export const workTitle = work => localizedTitle(work[8], work[0] || work[1])
export const workAliases = work => [work[0], work[1], ...Object.values(titles[work[8]] || {})]
export function t(key, params = {}) {
  const template = messages[key]?.[languages.indexOf(locale)] ?? key
  return template.replace(/\{(\w+)\}/g, (_, name) => params[name])
}

const bindings = []
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
while (walker.nextNode()) {
  const node = walker.currentNode
  const key = node.data.trim()
  if (Object.hasOwn(messages,key)) bindings.push(() => {node.data = t(key)})
}
for (const element of document.querySelectorAll('[aria-label],[title],[placeholder]')) {
  for (const attr of ['aria-label','title','placeholder']) {
    const key = element.getAttribute(attr)
    if (key) bindings.push(() => element.setAttribute(attr,t(key)))
  }
}
function translate() {
  selector.value = locale
  document.documentElement.lang = locale
  document.title = `AniSpace | ${t('3D 캐릭터 지도')}`
  bindings.forEach(update => update())
  for (const option of document.querySelectorAll('#minimum option')) option.textContent = t('{n}명 이상',{n:option.value})
  window.dispatchEvent(new Event('languagechange'))
}
selector.onchange = () => {
  locale = selector.value
  try { localStorage.setItem('anispace.language',locale) } catch {}
  translate()
}
translate()