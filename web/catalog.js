import {characterName, localizedTitle, t} from './i18n.js'

const title = work => localizedTitle(work.id, work.name || work.name_cn || `#${work.id}`)

export async function request(path, options) {
  const response = await fetch(`https://api.bgm.tv/v0/${path}`, {
    ...options, credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer'
  })
  if (!response.ok) throw Error(`Bangumi HTTP ${response.status}`)
  return response.json()
}

function source(type, item) {
  const link = document.createElement('a')
  link.href = `https://bgm.tv/${type}/${item.id}`
  link.target = '_blank'
  link.rel = 'noreferrer'
  link.textContent = item.name || item.name_cn || `#${item.id}`
  return link
}

export function setupCatalog() {
  const catalog = document.querySelector('#catalog')
  const form = catalog.querySelector('form')
  const input = form.querySelector('input')
  const titles = catalog.querySelector('#titles')
  const cast = catalog.querySelector('#cast')
  const heading = catalog.querySelector('#cast-title')
  const status = catalog.querySelector('#catalog-status')
  document.body.classList.add('catalog')
  catalog.hidden = false
  catalog.prepend(document.querySelector('#switch'))
  let message = ''
  let matches = [], selected = null, characters = []
  function translate() {
    document.title = `AniSpace | ${t('작품 검색')}`
    status.textContent = message ? t(message) : ''
    matches.forEach((work, index) => { titles.children[index].textContent = title(work) })
    if (selected) heading.firstElementChild.textContent = title(selected)
    characters.forEach((character,index) => {
      const link = cast.children[index]
      link.firstChild.textContent = characterName(character.id,character.name)
      const role = ({主角:'주연',配角:'조연',客串:'카메오'})[character.relation]
      link.querySelector('small').textContent = role ? t(role) : character.relation
    })
  }
  window.addEventListener('languagechange', translate)
  translate()
  async function load(action) {
    if (catalog.ariaBusy === 'true') return
    catalog.ariaBusy = 'true'
    message = '불러오는 중…'
    selected = null
    characters = []
    translate()
    cast.replaceChildren()
    heading.replaceChildren()
    try {
      message = await action()
    } catch (error) {
      console.error(error)
      message = 'Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.'
    } finally {
      catalog.ariaBusy = 'false'
      translate()
    }
  }
  function showCast(work) {
    return load(async () => {
      characters = await request(`subjects/${work.id}/characters`)
      selected = work
      heading.append(source('subject',work))
      cast.replaceChildren(...characters.map(character => {
        const link = source('character',character)
        const role = document.createElement('small')
        link.append(role)
        return link
      }))
      heading.scrollIntoView({block:'nearest'})
      return characters.length ? '' : '등록된 캐릭터가 없습니다.'
    })
  }
  form.onsubmit = event => {
    event.preventDefault()
    const keyword = input.value.trim()
    if (!keyword) return input.focus()
    load(async () => {
      matches = []
      titles.replaceChildren()
      const {data} = await request('search/subjects?limit=10', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({keyword, filter:{type:[2], nsfw:false}})
      })
      for (const work of data) {
        const button = document.createElement('button')
        button.onclick = () => showCast(work)
        titles.append(button)
      }
      matches = data
      return data.length ? '' : '검색 결과 없음'
    })
  }
}
