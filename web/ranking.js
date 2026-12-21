import {format, t, workTitle} from './i18n.js'

export function setupRanking(works, selectWork) {
  const dialog = document.querySelector('#ranking')
  const list = document.querySelector('#rank-list')
  const space = document.querySelector('#space')
  const minimum = document.querySelector('#minimum')
  const previous = document.querySelector('#prev')
  const next = document.querySelector('#next')
  const size = 40
  let page = 0, sorted = []

  function render() {
    const offset = page * size
    list.replaceChildren(...sorted.slice(offset, offset + size).map((work, index) => {
      const button = document.createElement('button')
      button.className = 'rank-row'
      button.title = workTitle(work)
      for (const text of [offset+index+1, button.title, `${work[2].length}/${work[7]}`, work[space.value].toFixed(5)]) {
        const cell = document.createElement('span')
        cell.textContent = text
        button.append(cell)
      }
      button.onclick = () => { dialog.close(); selectWork(work,space.value) }
      return button
    }))
    list.scrollTop = 0
    previous.disabled = page === 0
    next.disabled = offset + size >= sorted.length
    document.querySelector('#page').textContent = `${page+1} / ${Math.ceil(sorted.length/size)} · ${t('{n}편',{n:format(sorted.length)})}`
  }
  function sort() {
    page = 0
    sorted = works.filter(work => work[2].length >= Number(minimum.value))
    sorted.sort((left,right) => right[space.value]-left[space.value] || right[2].length-left[2].length || left[8]-right[8])
    render()
  }
  previous.onclick = () => { page--; render() }
  next.onclick = () => { page++; render() }
  space.onchange = minimum.onchange = sort
  window.addEventListener('languagechange', () => { if (dialog.open) render() })
  document.querySelector('#close-rank').onclick = () => dialog.close()
  const open = document.querySelector('#open-rank')
  open.disabled = false
  open.onclick = () => { if (!sorted.length) sort(); else render(); dialog.showModal() }
}