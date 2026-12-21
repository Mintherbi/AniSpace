import * as THREE from 'three'
import { setupCharts } from './charts.js'
import { setupAbout } from './about.js'
import {characterAliases, characterName, format, localizedTitle, t, workAliases, workTitle} from './i18n.js'
import { setupRanking } from './ranking.js'
import { request, setupCatalog } from './catalog.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { createIcons, Orbit, Search, Info, ChevronDown, Plus, Minus, Scan, Rotate3d, X, ArrowUpRight } from 'lucide'

createIcons({icons:{Orbit, Search, Info, ChevronDown, Plus, Minus, Scan, Rotate3d, X, ArrowUpRight}})
const profile = document.querySelector('#profile')
const fields = {gender:'성별',age:'나이',birthday:'생일',blood_type:'혈액형',height:'키',weight:'체중',hair_color:'머리색',eye_color:'눈 색',hair_style:'머리 모양',occupation:'직업',affiliation:'소속',school:'학교',origin:'출신',species:'종족',identity:'신분',personality:'성격',family:'가족'}
const roles = {main:'주연',support:'조연',guest:'카메오'}
const el = selector => document.querySelector(selector)
const palette = {
  black:['검정','#16191e'], brown:['갈색','#bd8151'], gold:['금색','#ffca51'], yellow:['노랑','#fff667'],
  orange:['주황','#ff893d'], red:['빨강','#ff505b'], pink:['분홍','#ff89cc'], purple:['보라','#bf85ff'],
  blue:['파랑','#549dff'], green:['초록','#59e598'], white:['흰색','#ffffff'], silver:['은색','#cfdeee'],
  gray:['회색','#91969e'], unknown:['미확인','#8d9ba7']
}
const map = el('#map'), tip = el('#tip'), input = el('input'), results = el('#results')
el('#info').onclick = () => el('dialog').showModal()
el('dialog button').onclick = () => el('dialog').close()
function collapse(hidden) {
  el('#legend').hidden = hidden
  el('#toggle').setAttribute('aria-expanded', String(!hidden))
}
el('#toggle').onclick = () => collapse(!el('#legend').hidden)
collapse(innerWidth < 700 || innerHeight < 670)

const params = new URLSearchParams(location.search)
const local = params.has('local')
const cloudBuild = import.meta.env.MODE === 'cloud'
const publicCloud = cloudBuild && !local && !params.has('search')
const clusterName = n => `C${String(n).padStart(2,'0')}`
const clusterColor = i => `#${new THREE.Color().setHSL(i*.381966, .76, [.46,.56,.36][i%3],THREE.SRGBColorSpace).getHexString()}`
async function readMap(blob) {
  const compressed = new Uint8Array(await blob.slice(0,1).arrayBuffer())[0] === 31
  const stream = compressed ? blob.stream().pipeThrough(new DecompressionStream('gzip')) : blob.stream()
  return new Response(stream).json()
}

function start([points, works, umap, clusters], casts = works.map(work=>work[2]), subjectIds = [], variances = works.map(work=>[work[6],work[9]])) {
  if (!points.length || (!publicCloud && !works.length) || umap.length !== points.length) throw Error('Invalid map')
  const clusterCount = new Set(clusters).size
  if ((publicCloud || clusters !== undefined) && (clusters?.length !== points.length ||
      !clusters.every(n=>Number.isSafeInteger(n) && n>=1 && n<=clusterCount))) throw Error('Invalid cluster labels')
  const clusterColors = Array.from({length:clusterCount},(_,i)=>clusterColor(i))
  const mode = el('#color-mode')
  if (publicCloud) mode.querySelectorAll('[value=gender],[value=role]').forEach(option=>option.remove())
  if (clusters) {
    const option = new Option(t('군집'),'cluster')
    mode.prepend(option)
    mode.value = 'cluster'
    window.addEventListener('languagechange',()=>{option.textContent=t('군집')})
  }
  const projection = el('#projection')
  const memberships = points.map(() => [])
  casts.forEach((cast, index) => cast.forEach(cid => memberships[cid].push(index)))
  const photoColors = new Map()
  if (publicCloud) {
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith('anispace.photo.')) continue
        const color = localStorage.getItem(key)
        if (/^#[0-9a-f]{6}$/.test(color)) photoColors.set(Number(key.split('.')[2]),color)
      }
    } catch (error) {
      console.warn('Cannot read portrait colors',error)
    }
  }
  const counts = {all:points.length}
  const positions = [], colors = [], kinds = []
  for (const point of points) {
    const key = point[5] || 'unknown'
    counts[key] = (counts[key] || 0) + 1
    positions.push(...point.slice(2,5).map(value => value / 100000))
    const photo = photoColors.get(point[0])
    const tint = new THREE.Color(photo || palette[key][1])
    colors.push(...tint.toArray())
    kinds.push(photo ? 1 : key === 'unknown' ? 0 : key === 'black' ? 2 : 1)
  }
  const explicit = points.filter(point => point[6]).length
  function localizeSummary() {
    if (publicCloud) {
      el('#counts').textContent = `${format(points.length)} ${t('캐릭터')}`
      el('#sources').textContent = t('군집별 색상으로 시작합니다. 점을 선택하면 Bangumi에 ID를 보내 사진 평균색을 이 브라우저에 저장하고 공동 출연진을 강조합니다.')
      return
    }
    el('#counts').innerHTML = `<b>${format(points.length)}</b> ${t('캐릭터')} <b>${format(works.length)}</b> ${t('작품 수')}`
    el('#sources').textContent = t('머리색은 프로필 명시 {a}명, 설명에서 추출한 후보 {b}명입니다. 후보는 오탐이 있을 수 있습니다. 미확인 {c}명은 작은 회색 점입니다.', {
      a:format(explicit), b:format(points.length-counts.unknown-explicit), c:format(counts.unknown)
    })
  }
  localizeSummary()
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true})
  const canvas = renderer.domElement
  map.append(canvas)
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42,1,0.005,50)
  const controls = new OrbitControls(camera, canvas)
  controls.autoRotateSpeed = 0.65
  controls.minDistance = 0.015
  controls.maxDistance = 9
  controls.zoomToCursor = true
  const geometry = new THREE.BufferGeometry()
  const attr = (name, data, size) => geometry.setAttribute(name,new THREE.Float32BufferAttribute(data,size))
  attr('position',positions,3)
  attr('tint',colors,3)
  attr('kind',kinds,1)
  attr('visiblePoint',new Float32Array(points.length).fill(1),1)
  const uniforms = {pixel:{value:1}, fade:{value:1}, zoom:{value:1}, isolated:{value:0}}
  const material = new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`attribute vec3 tint; attribute float kind,visiblePoint;
      uniform float pixel,zoom,isolated; varying vec3 rgb; varying float type,opacity;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*pos;
        float scale=clamp(zoom/-pos.z,.55,2.6);
        gl_PointSize=pixel*(kind==0.?mix(2.25,8.,isolated):mix(7.5,10.,isolated))*scale;
        type=kind; rgb=tint; opacity=visiblePoint*(kind==0.?clamp(scale*.55+isolated,.14,.9):1.);
      }`,
    fragmentShader:`uniform float fade; varying vec3 rgb; varying float type,opacity;
      void main(){
        float radius=length(gl_PointCoord-.5)*2.;
        if(radius>1.||opacity==0.) discard;
        vec3 color=mix(rgb,vec3(.045),smoothstep(.58,.94,radius)*.6);
        gl_FragColor=vec4(color,opacity*fade*(1.-smoothstep(.72,1.,radius)));
        #include <colorspace_fragment>
      }`})
  const cloud = new THREE.Points(geometry,material)
  scene.add(cloud)
  const links = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({color:0x008579,transparent:true,opacity:.64,depthTest:false}))
  const markers = new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size:6,sizeAttenuation:false,color:0x006e63,depthTest:false,transparent:true}))
  links.renderOrder = 1
  markers.renderOrder = 2
  scene.add(links,markers)
  const vector = index => new THREE.Vector3().fromArray(positions,index*3)
  let selected = -1, locked = false, dragging = false, origin, dirty = true, filter = 'all'
  const visibility = geometry.attributes.visiblePoint
  let lookup, publicWorks = []
  const plots = el('#cast-plots')
  const charts = setupCharts({points, casts, clusters, clusterColors, clusterName, readMap, workId:work=>publicCloud?subjectIds[work]:works[work][8]})
  const distributions = [0,1].map(axis=>{
    const values = variances.filter((_,i)=>casts[i].length>=2).map(pair=>pair[axis])
    const max = values.reduce((peak,value)=>Math.max(peak,value),0)
    const bins = Array(24).fill(0)
    for (const value of values) {
      const bin = max ? Math.floor(value/max*bins.length) : 0
      bins[Math.min(bin,bins.length-1)]++
    }
    return {max,bins,peak:Math.max(...bins)}
  })
  function variancePlot(work) {
    const axis = projection.value==='umap' ? 1 : 0
    const {max,bins,peak} = distributions[axis]
    const value = variances[work][axis]
    const chart = document.createElement('div')
    chart.className = 'variance'
    const graph = document.createElement('canvas')
    graph.width = 256
    graph.height = 112
    const ctx = graph.getContext('2d')
    ctx.scale(2,2)
    ctx.fillStyle = '#346599aa'
    bins.forEach((count,i)=>{
      if (count) ctx.fillRect(4+i*5,52,4,-Math.max(1,44*count/peak))
    })
    ctx.fillStyle = '#006e63'
    ctx.fillRect(3+(max ? 120*value/max : 0),2,2,52)
    const number = document.createElement('span')
    number.textContent = value.toFixed(5)
    chart.append(document.createElement('small'),graph,number)
    return chart
  }
  function labelPlots() {
    const titles = new Map(publicWorks.map(work=>[work.id,work.name || work.name_cn]))
    if (!plots.children.length) plots.textContent = t('지도에 표시된 출연작이 없습니다.')
    for (const plot of plots.children) {
      const work = Number(plot.dataset.work)
      const id = subjectIds[work]
      const name = publicCloud ? localizedTitle(id,titles.get(id) || `#${id}`) : workTitle(works[work])
      plot.firstChild.textContent = plot.title = name
      const chart = plot.querySelector('.variance')
      chart.firstChild.textContent = t('분산 분포')
      chart.title = t('전체 작품 분산 분포 · 2명 이상 · 민트색은 이 작품')
      plot.lastChild.textContent = `${projection.value.toUpperCase()} · ${format(casts[work].length)} ${t('캐릭터')}`
    }
    charts.labels([...plots.children])
  }
  function showPlots(index) {
    const rotation = camera.quaternion.clone().invert()
    plots.replaceChildren(...memberships[index].map(work=>{
      const plot = document.createElement('div')
      plot.dataset.work = work
      const preview = document.createElement('canvas')
      preview.width = 400
      preview.height = 200
      const ctx = preview.getContext('2d')
      ctx.scale(2,2)
      const cast = casts[work]
      const coords = cast.map(cid=>vector(cid).applyQuaternion(rotation))
      const bounds = new THREE.Box3().setFromPoints(coords)
      const center = bounds.getCenter(new THREE.Vector3())
      const size = bounds.getSize(new THREE.Vector3())
      const scale = Math.min(180/size.x,80/size.y,1e6)
      function dot(point,radius,color) {
        ctx.beginPath()
        ctx.arc(100+(point.x-center.x)*scale,50-(point.y-center.y)*scale,radius,0,2*Math.PI)
        ctx.fillStyle = color
        ctx.fill()
      }
      const clusterColor = cid=>clusterColors[clusters[cid]-1]
      coords.forEach((point,i)=>dot(point,3,mode.value==='cluster'?clusterColor(cast[i]):'#346599cc'))
      const focus = coords[cast.indexOf(index)]
      dot(focus,7,'#ffffff')
      dot(focus,5,'#006e63')
      if (mode.value==='cluster') dot(focus,3,clusterColor(index))
      plot.append(document.createElement('b'),preview,variancePlot(work),document.createElement('small'))
      return plot
    }))
    charts.focus(index, memberships[index])
    labelPlots()
    plots.scrollLeft = 0
    el('#cast-clouds').hidden = false
  }
  function clear() {
    lookup?.abort()
    locked = false
    profile.hidden = true
    el('#cast-clouds').hidden = true
    el('#portrait').replaceChildren()
    selected = -1
    links.visible = markers.visible = false
    uniforms.fade.value = 1
    tip.hidden = true
    canvas.style.cursor = 'grab'
    dirty = true
  }
  function highlight(index) {
    const others = new Set(activeWork ? activeWork[2] : memberships[index].flatMap(work => casts[work]))
    others.delete(index)
    const peers = [...others].filter(i=>visibility.array[i])
    const center = vector(index), ends = peers.map(vector)
    links.geometry.dispose()
    markers.geometry.dispose()
    links.geometry = new THREE.BufferGeometry().setFromPoints(ends.flatMap(end => [center,end]))
    markers.geometry = new THREE.BufferGeometry().setFromPoints([center,...ends])
    if (mode.value==='cluster') {
      const colors = [index,...peers].flatMap(i=>new THREE.Color(clusterColors[clusters[i]-1]).toArray())
      markers.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    }
    markers.visible = true
    links.visible = ends.length > 0
    uniforms.fade.value = .28
    dirty = true
    return others.size
  }
  function show(index) {
    if (index === selected) return
    clear()
    if (index < 0) return
    selected = index
    const cluster = clusters ? ` · ${clusterName(clusters[index])}` : ''
    if (publicCloud) {
      el('#tip b').textContent = characterName(points[index][0],points[index][1]) + cluster
      tip.hidden = false
      canvas.style.cursor = 'pointer'
      dirty = true
      return
    }
    const point = points[index], group = memberships[index]
    const peerCount = highlight(index)
    canvas.style.cursor = 'pointer'
    tip.hidden = false
    el('#tip b').textContent = characterName(point[0],point[1]) + cluster
    el('#tip p').textContent = activeWork ? workTitle(activeWork) : group.slice(0,3).map(work => workTitle(works[work])).join(' · ') + (group.length>3 ? ' '+t('외 {n}편',{n:group.length-3}) : '')
    const hair = t(palette[point[5] || 'unknown'][0]) + (point[5] ? ` (${t(point[6]?'프로필':'추정')})` : '')
    el('#tip small').textContent = `${t('머리색')}: ${hair}  ·  ${t('함께 출연 {n}명',{n:format(peerCount)})}`
  }
  function translateProfile(index) {
    labelPlots()
    const [id,original] = points[index]
    const name = characterName(id,original)
    el('#character-name').textContent = name
    const image = el('#portrait img')
    if (image) image.alt = `${name} ${t('프로필 사진')}`
    el('#profile ul').replaceChildren(...publicWorks.map(work=>{
      const item = document.createElement('li')
      item.textContent = localizedTitle(work.id,work.name || work.name_cn || `#${work.id}`)
      return item
    }))
  }
  async function publicProfile(index) {
    const id = points[index][0]
    el('#profile h3').textContent = t('함께 출연 {n}명',{n:format(highlight(index))})
    lookup?.abort()
    lookup = new AbortController()
    const {signal} = lookup
    const portrait = el('#portrait')
    const status = el('#co-stars')
    const facts = el('#profile dl')
    facts.replaceChildren()
    portrait.replaceChildren()
    publicWorks = []
    translateProfile(index)
    el('#profile .identity a').href = `https://bgm.tv/character/${id}`
    el('#credit').hidden = false
    status.textContent = t('불러오는 중…')
    profile.hidden = false
    el('.profile-body').scrollTop = 0
    try {
      const person = await request(`characters/${id}`,{signal})
      if (signal.aborted) return
      if (person.id !== id || person.locked || person.nsfw) {
        status.textContent = t('공개 프로필 없음')
        portrait.textContent = t('사진 없음')
        return
      }
      points[index][1] = person.name
      translateProfile(index)
      status.textContent = `#${id}`
      for (const {key,value} of person.infobox || []) {
        if (typeof value !== 'string' || !value) continue
        const term = document.createElement('dt'), detail = document.createElement('dd')
        term.textContent = key
        detail.textContent = value
        facts.append(term,detail)
      }
      if (person.images?.medium) showPhoto(person.images.medium,characterName(id,person.name),index)
      else portrait.textContent = t('사진 없음')
    } catch (error) {
      if (signal.aborted) return
      console.error(error)
      status.textContent = t('Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.')
      portrait.textContent = t('사진 없음')
      return
    }
    try {
      const works = await request(`characters/${id}/subjects`,{signal})
      if (signal.aborted) return
      publicWorks = works.filter(work=>work.type===2)
      translateProfile(index)
    } catch (error) {
      if (signal.aborted) return
      console.error(error)
      el('#profile ul').textContent = t('Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.')
    }
  }
  function showPhoto(url,name,index) {
    const portrait = el('#portrait')
    const image = new Image()
    image.alt = `${name} ${t('프로필 사진')}`
    image.referrerPolicy = 'no-referrer'
    if (publicCloud) {
      image.crossOrigin = 'anonymous'
      image.onload = () => {
        if (!portrait.contains(image)) return
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(image,0,0)
        const {data} = ctx.getImageData(0,0,canvas.width,canvas.height)
        let r=0, g=0, b=0, weight=0
        for (let i=0; i<data.length; i+=4) {
          const alpha = data[i+3]
          r += data[i]*alpha
          g += data[i+1]*alpha
          b += data[i+2]*alpha
          weight += alpha
        }
        if (!weight) return
        const tint = new THREE.Color().setRGB(r/weight/255,g/weight/255,b/weight/255,THREE.SRGBColorSpace)
        const id = points[index][0], hex = `#${tint.getHexString()}`
        photoColors.set(id,hex)
        if (mode.value==='hair') {
          geometry.attributes.tint.setXYZ(index,tint.r,tint.g,tint.b)
          geometry.attributes.tint.needsUpdate = true
          kinds[index] = 1
          geometry.attributes.kind.setX(index,1)
          geometry.attributes.kind.needsUpdate = true
        }
        el('#co-stars').textContent = `#${id} · ${hex}`
        try {
          localStorage.setItem(`anispace.photo.${id}`,hex)
        } catch (error) {
          console.warn('Cannot save portrait color',error)
        }
        dirty = true
      }
    }
    image.onerror = () => { if(portrait.contains(image)) portrait.textContent = t('사진 없음') }
    portrait.replaceChildren(image)
    image.src = url
  }
  function select(index) {
    pending = null
    show(index)
    if(index < 0) return
    locked = true
    tip.hidden = true
    showPlots(index)
    if(innerWidth < 700) collapse(true)
    if (publicCloud) return publicProfile(index)
    const [id,name,,,,color,explicit,details] = points[index]
    const credits = memberships[index].map(workIndex => {
      const work = works[workIndex]
      const [,,cast,parts,year] = work
      const role = roles[parts[cast.indexOf(index)]]
      return {title:workTitle(work),year,role:role && t(role)}
    }).sort((first,second)=>(second.year||0)-(first.year||0))
    const peers = new Set(memberships[index].flatMap(work => works[work][2]))
    el('#character-name').textContent = characterName(id,name)
    el('#co-stars').textContent = t('함께 출연 {n}명',{n:format(peers.size-1)})
    el('#profile a').href = `https://bgm.tv/character/${id}`
    const portrait = el('#portrait')
    portrait.hidden = import.meta.env.PROD || local
    if (import.meta.env.DEV && !local) showPhoto(`https://api.bgm.tv/v0/characters/${id}/image?type=medium`,characterName(id,name))
    const facts = el('#profile dl')
    facts.replaceChildren()
    for(const [key,label] of Object.entries(fields)) {
      let value = details[key]?.join(' · ')
      if(key==='gender') value = ({男:t('남성'),女:t('여성')})[value] || value
      if(key==='hair_color' && color) value = t(palette[color][0]) + (explicit ? '' : ` (${t('추정')})`)
      if(!value) continue
      const term = document.createElement('dt'), description = document.createElement('dd')
      term.textContent = t(label)
      description.textContent = value
      facts.append(term,description)
    }
    el('#profile h3').textContent = t('출연작 {n}편',{n:credits.length})
    el('#profile ul').replaceChildren(...credits.map(({title,year,role})=>{
      const item = document.createElement('li'), meta = document.createElement('small')
      item.textContent = title
      meta.textContent = [year, role].filter(Boolean).join(' · ')
      item.append(meta)
      return item
    }))
    profile.hidden = false
    el('.profile-body').scrollTop = 0
  }
  el('#profile button').onclick = clear
  let activeWork = null, showingWorkTitle = false
  const colorKeys = []
  const palettes = {
    cluster:Object.fromEntries(clusterColors.map((hex,i)=>[clusterName(i+1),[clusterName(i+1),hex]])),
    hair:palette,
    gender:{male:['남성','#47c7ef'],female:['여성','#fc9477'],other:['기타','#c0a1ff'],unknown:palette.unknown},
    credits:{one:['1편','#66aaff'],few:['2~3편','#50e6c6'],several:['4~9편','#ffca51'],many:['10편 이상','#fc6b93']},
    role:{main:['주연','#ffca51'],support:['조연','#50e6c6'],guest:['카메오','#b38eff'],unknown:palette.unknown}
  }
  const highest = []
  for (const work of works) work[2].forEach((index, slot) => {
    const role = work[3][slot]
    if(role && (!highest[index] || role==='main' || highest[index]==='guest')) highest[index]=role
  })
  function applyFilter(key) {
    clear()
    filter = key
    points.forEach((point,index) => visibility.array[index] = Number(colorKeys[index] !== null && (key==='all' || colorKeys[index]===key)))
    visibility.needsUpdate = true
    for (const button of el('#legend').children) button.setAttribute('aria-pressed', String(button.dataset.key===key))
  }
  function recolor() {
    markers.material.vertexColors = mode.value==='cluster'
    markers.material.color.set(mode.value==='cluster'?0xffffff:0x006e63)
    markers.material.needsUpdate = true
    const scheme = palettes[mode.value]
    const cast = activeWork && new Map(activeWork[2].map((index,slot)=>[index,activeWork[3][slot]]))
    const totals = {all:cast ? cast.size : points.length}
    const tints = Object.fromEntries(Object.entries(scheme).map(([key,entry]) => [key,new THREE.Color(entry[1])]))
    points.forEach((point,index)=>{
      colorKeys[index] = null
      if(cast && !cast.has(index)) return
      let key = point[5] || 'unknown'
      if(mode.value==='cluster') key = clusterName(clusters[index])
      else if(mode.value==='gender') {
        const gender = point[7].gender?.join('')
        key = !gender?'unknown':gender==='男'?'male':gender==='女'?'female':'other'
      } else if(mode.value==='credits') {
        const count = memberships[index].length
        key = count===1?'one':count<=3?'few':count<=9?'several':'many'
      } else if(mode.value==='role') key = (cast ? cast.get(index) : highest[index]) || 'unknown'
      totals[key] = (totals[key]||0)+1
      colorKeys[index] = key
      const photo = mode.value==='hair' && photoColors.get(point[0])
      const tint = photo ? new THREE.Color(photo) : tints[key]
      tint.toArray(geometry.attributes.tint.array,index*3)
      kinds[index] = photo ? 1 : key==='unknown' ? 0 : key==='black' ? 2 : 1
    })
    geometry.attributes.kind.array.set(kinds)
    geometry.attributes.kind.needsUpdate = geometry.attributes.tint.needsUpdate = true
    el('#legend').replaceChildren()
    for (const [key,[label,hex]] of Object.entries({all:['전체','#006e63'],...scheme})) {
      const button = document.createElement('button')
      button.dataset.key = key
      button.dataset.label = label
      button.innerHTML = `<i style="background:${hex}"></i>${t(label)}<span>${format(totals[key]||0)}</span>`
      button.onclick = () => {applyFilter(filter===key?'all':key);if(innerWidth<700) collapse(true)}
      el('#legend').append(button)
    }
    applyFilter('all')
  }
  mode.onchange = () => {recolor();collapse(false)}
  function selectWork(work) {
    reset(work)
    if(innerWidth<700) collapse(true)
  }
  if (!publicCloud) setupRanking(works,(work,space)=>{
    if(space==='6' || space==='9') {
      const next = space==='9' ? 'umap' : 'pca'
      if(projection.value!==next) {
        projection.value=next
        changeProjection()
      }
    }
    selectWork(work)
  })
  function changeProjection() {
    const pinned = locked ? selected : -1
    pending = null
    if (!publicCloud || pinned < 0) clear()
    const nonlinear = projection.value==='umap'
    points.forEach((point,index)=>{
      const source = nonlinear ? umap[index] : point
      for(let axis=0;axis<3;axis++) positions[index*3+axis]=source[axis+(nonlinear?0:2)]/100000
    })
    geometry.attributes.position.array.set(positions)
    geometry.attributes.position.needsUpdate=true
    geometry.computeBoundingSphere()
    updateStats()
    frame()
    if(pinned>=0) {
      if (publicCloud) {
        highlight(pinned)
        showPlots(pinned)
      }
      else select(pinned)
    }
  }
  projection.onchange=changeProjection
  projection.disabled=false
  function reset(work=null) {
    controls.autoRotate = false
    el('#spin').setAttribute('aria-pressed','false')
    activeWork = work
    uniforms.isolated.value = work ? 1 : 0
    showingWorkTitle = !!work
    input.value = work ? workTitle(work) : ''
    updateStats()
    results.hidden = true
    recolor()
    frame()
  }
  function frame() {
    if(projection.value==='umap') controls.target.set(0,0,0)
    else controls.target.set(.08,.16,0)
    const distance = Math.max(2.22, 2.08/camera.aspect)
    uniforms.zoom.value = distance * (innerWidth<700 ? .78 : 1)
    camera.position.copy(controls.target).addScaledVector(new THREE.Vector3(.34,.51,1).normalize(),distance)
    controls.update()
  }
  function resize() {
    const width = map.clientWidth, height = map.clientHeight
    uniforms.pixel.value = Math.min(devicePixelRatio,2)
    renderer.setPixelRatio(uniforms.pixel.value)
    renderer.setSize(width,height)
    camera.aspect = width/height
    camera.updateProjectionMatrix()
    reset()
  }
  window.addEventListener('resize',resize)
  controls.addEventListener('change',()=>{dirty=true})
  resize()
  el('#reset').onclick = () => reset()
  function zoom(scale) {
    camera.position.sub(controls.target).multiplyScalar(scale).add(controls.target)
    controls.update()
  }
  el('#plus').onclick = () => zoom(.73)
  el('#minus').onclick = () => zoom(1/.73)
  el('#spin').onclick = () => {
    controls.autoRotate = !controls.autoRotate
    el('#spin').setAttribute('aria-pressed',String(controls.autoRotate))
  }
  function pick(event) {
    const rect = canvas.getBoundingClientRect()
    const cursorX = event.clientX-rect.left, cursorY = event.clientY-rect.top
    const projected = new THREE.Vector3()
    const matrix = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    let best = Infinity, hit = -1
    for(let index=0;index<points.length;index++) {
      if(!visibility.array[index]) continue
      projected.fromArray(positions,index*3).applyMatrix4(matrix)
      if(Math.abs(projected.z)>1) continue
      const dx = (projected.x+1)*rect.width/2-cursorX, dy = (1-projected.y)*rect.height/2-cursorY
      const distance = dx*dx+dy*dy
      const radius = event.pointerType==='touch'?15:activeWork?7:kinds[index]?5:3
      const score = distance/(kinds[index]?5:1)
      if(distance<radius*radius && score<best){best=score;hit=index}
    }
    return hit
  }
  let pending
  canvas.addEventListener('pointermove',event=>{if(!dragging && !locked && event.pointerType!=='touch') pending=event})
  canvas.addEventListener('pointerleave',()=>{pending=null;if(!locked) clear()})
  canvas.addEventListener('pointerdown',event=>{
    pending=null;dragging=true;origin=[event.clientX,event.clientY];results.hidden=true
    if(!locked) clear()
  })
  canvas.addEventListener('pointercancel',()=>{dragging=false})
  canvas.addEventListener('pointerup',event=>{
    dragging=false
    if(!origin || Math.hypot(event.clientX-origin[0],event.clientY-origin[1])>5) return
    const hit=pick(event)
    if(locked && hit===selected) clear()
    else select(hit)
  })
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s/g,'')
  const names = publicCloud ? [] : points.map(point=>normalize(characterAliases(point).join('\0')))
  const titles = works.map(work=>normalize(workAliases(work).join('\0')))
  input.disabled=publicCloud
  input.oninput = () => {
    showingWorkTitle = false
    const query=normalize(input.value)
    results.replaceChildren()
    results.hidden=!query
    if(!query){reset();return}
    for(const [list,isWork] of [[names,false],[titles,true]]) {
      let count=0
      for(let index=0;index<list.length && count<5;index++) {
        if(!list[index].includes(query)) continue
        count++
        const button=document.createElement('button')
        const detail=document.createElement('small')
        button.textContent=isWork?workTitle(works[index]):characterName(points[index][0],points[index][1])
        detail.textContent=isWork?t('작품 · {n}명',{n:works[index][2].length}):workTitle(works[memberships[index][0]])
        button.append(detail)
        button.onclick=()=>{
          if(isWork) selectWork(works[index])
          else {
            reset()
            input.value=characterName(points[index][0],points[index][1])
            const offset=camera.position.clone().sub(controls.target)
            controls.target.copy(vector(index))
            camera.position.copy(controls.target).addScaledVector(offset,.7)
            controls.update();select(index)
          }
        }
        results.append(button)
      }
    }
    if(!results.childElementCount) results.textContent=t('검색 결과 없음')
  }
  function updateStats() {
    const work = activeWork
    const axis = projection.value==='umap' ? 9 : 6
    el('#work-stats').textContent = work ? `${t('좌표')} ${work[2].length}/${work[7]} · 32D ${work[5].toFixed(4)} · ${projection.value.toUpperCase()} ${work[axis].toFixed(4)}` : ''
  }
  window.addEventListener('languagechange',()=>{
    if(showingWorkTitle) input.value = workTitle(activeWork)
    localizeSummary()
    updateStats()
    for(const button of el('#legend').children) button.querySelector('i').nextSibling.data = t(button.dataset.label)
    if(locked && publicCloud) {
      translateProfile(selected)
      el('#profile h3').textContent = t('함께 출연 {n}명',{n:format(highlight(selected))})
      return
    }
    if(locked) select(selected)
    else if(selected>=0) clear()
    if(!results.hidden) input.oninput()
  })
  input.onkeydown=event=>{if(event.key==='Enter')results.querySelector('button')?.click()}
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){clear();results.hidden=true}})
  el('#loading').hidden=true
  renderer.setAnimationLoop(()=>{
    if(controls.autoRotate && !dragging) controls.update()
    if(pending){show(pick(pending));pending=null}
    if(!dirty) return
    renderer.render(scene,camera)
    dirty=false
    if(selected<0 || locked) return
    const pos=vector(selected).project(camera)
    const left=(pos.x+1)*map.clientWidth/2, top=map.offsetTop+(1-pos.y)*map.clientHeight/2
    if(innerWidth<700 && innerHeight>600){
      tip.style.left='15px'
      tip.style.top=top<map.offsetTop+tip.offsetHeight+30 ? `${innerHeight-tip.offsetHeight-76}px` : `${map.offsetTop+12}px`
      return
    }
    tip.style.left=`${Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,left+18))}px`
    tip.style.top=`${Math.max(map.offsetTop+5,Math.min(innerHeight-tip.offsetHeight-8,top-tip.offsetHeight-12))}px`
  })
}
function failed(error) {
  console.error(error)
  const status = el('#loading')
  status.hidden = false
  status.textContent = t('지도를 불러오지 못했습니다.')
  if (local) el('#local').prepend(status)
}
async function launch() {
  if ((cloudBuild || import.meta.env.DEV) && !local) {
    if (params.has('about')) return setupAbout(Number(params.get('about')),clusterName,clusterColor)
    el('#about-link').hidden = false
  }
  if (import.meta.env.PROD) {
    const link = el('#switch')
    link.hidden = false
    link.href = local ? './' : '?local'
    const back = cloudBuild && !publicCloud
    if (back) link.href = './'
    const translate = () => {link.textContent = t(back ? '캐릭터 지도' : local ? '작품 검색' : '내 지도 파일 열기')}
    window.addEventListener('languagechange',translate)
    translate()
  }
  if (publicCloud) {
    document.body.classList.add('cloud')
    el('#browse').hidden = false
    const response = await fetch('./cloud.json.gz?v=5')
    if (!response.ok) throw Error(`Cloud HTTP ${response.status}`)
    const {rows,casts,subjectIds,variances,clusters} = await readMap(await response.blob())
    if (subjectIds?.length !== casts.length) throw Error('Invalid cloud subject IDs')
    if (variances?.length !== casts.length) throw Error('Invalid cloud variances')
    return start([rows.map(([id,x,y,z,,,,hair])=>[id,'',x,y,z,hair]), [], rows.map(row=>row.slice(4,7)),clusters], casts, subjectIds, variances)
  }
  if (import.meta.env.PROD && !local) return setupCatalog()
  if (local) {
    el('#loading').hidden = true
    el('#local').hidden = false
    const picker = el('#local input')
    picker.onchange = async () => {
      const file = picker.files[0]
      if (!file) return
      picker.disabled = true
      try {
        start(await readMap(file))
        el('#local').hidden = true
      } catch (error) {
        failed(error)
        picker.value = ''
        picker.disabled = false
      }
    }
    return
  }
  const response = await fetch('/map.json.gz')
  if (!response.ok) throw Error('map.json.gz')
  start(await readMap(await response.blob()))
}
launch().catch(failed)