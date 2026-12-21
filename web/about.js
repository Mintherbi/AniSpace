import {request} from './catalog.js'
import {characterName,format,localizedTitle,t} from './i18n.js'

function source(type,id) {
  const link=document.createElement('a')
  link.href=`https://bgm.tv/${type}/${id}`
  link.target='_blank'
  link.rel='noreferrer'
  return link
}

function representative(person,rank) {
  const card=document.createElement('article')
  const portrait=document.createElement('div')
  const name=source('character',person.id)
  const work=source('subject',person.work)
  const distance=document.createElement('small')
  const facts=document.createElement('p')
  const image=new Image()
  image.referrerPolicy='no-referrer'
  let status='불러오는 중…'
  function translate() {
    image.alt=characterName(person.id,person.name)
    name.textContent=`${rank}. ${image.alt}`
    work.textContent=localizedTitle(person.work,person.title)
    distance.textContent=`${t('중심 거리')} · ${person.distance.toFixed(3)}`
    if(status) portrait.textContent=t(status)
  }
  card.append(portrait,name,work,distance,facts)
  translate()
  window.addEventListener('languagechange',translate)
  image.onerror=()=>{status='사진 없음'; translate()}
  request(`characters/${person.id}`).then(profile=>{
    if(profile.id!==person.id || profile.locked || profile.nsfw) {
      status='공개 프로필 없음'
      translate()
      return
    }
    facts.textContent=(profile.infobox || []).filter(({value})=>typeof value==='string' && value && value.length<=40)
      .slice(0,4).map(({key,value})=>`${key}: ${value}`).join('\n')
    if(!profile.images?.medium) {
      status='사진 없음'
      translate()
      return
    }
    status=''
    portrait.replaceChildren(image)
    image.src=profile.images.medium
  }).catch(error=>{
    console.error(error)
    status='Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.'
    translate()
  })
  return card
}

export async function setupAbout(number,clusterName,clusterColor) {
  document.body.classList.add('catalog')
  const page=document.querySelector('#about')
  page.hidden=false
  const heading=page.querySelector('h2')
  const nav=page.querySelector('nav')
  let groups
  try {
    const response=await fetch(import.meta.env.DEV?'/clusters.json':'./assets/clusters.json')
    if(!response.ok) throw Error(`Clusters HTTP ${response.status}`)
    groups=await response.json()
  } catch(error) {
    console.error(error)
    heading.textContent=t('군집 정보를 불러오지 못했습니다.')
    return
  }
  const selected=Number.isInteger(number) && number>=1 && number<=groups.length ? number : 1
  const group=groups[selected-1]
  groups.forEach((_,i)=>{
    const link=document.createElement('a')
    link.href=`?about=${i+1}`
    link.textContent=clusterName(i+1)
    link.style.setProperty('--color',clusterColor(i))
    if(i+1===selected) link.setAttribute('aria-current','page')
    nav.append(link)
  })
  function translate() {
    document.title=`AniSpace | About · ${clusterName(selected)}`
    heading.textContent=`${clusterName(selected)} · ${t('캐릭터')} ${format(group.characters)} · ${t('작품 수')} ${format(group.works)}`
    page.querySelector('#terms').textContent=`${t('특징 문자 쌍')} · ${group.terms}`
  }
  translate()
  window.addEventListener('languagechange',translate)
  page.querySelector('#representatives').replaceChildren(...group.people.map((person,i)=>representative(person,i+1)))
}
