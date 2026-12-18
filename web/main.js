import * as THREE from 'three'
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
const format = value => value.toLocaleString('ko-KR')
const map = el('#map'), tip = el('#tip'), input = el('input'), results = el('#results')
el('#info').onclick = () => el('dialog').showModal()
el('dialog button').onclick = () => el('dialog').close()
function collapse(hidden) {
  el('#legend').hidden = hidden
  el('#toggle').setAttribute('aria-expanded', String(!hidden))
}
el('#toggle').onclick = () => collapse(!el('#legend').hidden)
collapse(innerWidth < 700 || innerHeight < 670)

async function start() {
  const response = await fetch('/map.json.gz')
  if (!response.ok) throw Error('map.json.gz')
  const blob = await response.blob()
  const compressed = new Uint8Array(await blob.slice(0,1).arrayBuffer())[0] === 31
  const stream = compressed ? blob.stream().pipeThrough(new DecompressionStream('gzip')) : blob.stream()
  const [points, works] = await new Response(stream).json()
  const memberships = points.map(() => [])
  works.forEach((work, index) => work[2].forEach(cid => memberships[cid].push(index)))
  const counts = {all:points.length}
  const positions = [], colors = [], kinds = []
  for (const point of points) {
    const key = point[5] || 'unknown'
    counts[key] = (counts[key] || 0) + 1
    positions.push(...point.slice(2,5).map(value => value / 100000))
    colors.push(...new THREE.Color(palette[key][1]).toArray())
    kinds.push(key === 'unknown' ? 0 : key === 'black' ? 2 : 1)
  }
  const explicit = points.filter(point => point[6]).length
  el('#counts').innerHTML = `<b>${format(points.length)}</b> 캐릭터 <b>${format(works.length)}</b> 작품`
  el('#sources').textContent = `머리색은 프로필 명시 ${explicit}명, 설명에서 추출한 후보 ${format(points.length-counts.unknown-explicit)}명입니다. 후보는 오탐이 있을 수 있습니다. 미확인 ${format(counts.unknown)}명은 작은 회색 점입니다.`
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
  const uniforms = {pixel:{value:1}, fade:{value:1}, zoom:{value:1}}
  const material = new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`attribute vec3 tint; attribute float kind,visiblePoint;
      uniform float pixel,zoom; varying vec3 rgb; varying float type,opacity;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*pos;
        float scale=clamp(zoom/-pos.z,.55,2.6);
        gl_PointSize=pixel*(kind==0.?2.25:7.5)*scale;
        type=kind; rgb=tint; opacity=visiblePoint*(kind==0.?clamp(scale*.55,.14,.85):1.);
      }`,
    fragmentShader:`uniform float fade; varying vec3 rgb; varying float type,opacity;
      void main(){
        float radius=length(gl_PointCoord-.5)*2.;
        if(radius>1.||opacity==0.) discard;
        vec3 color=type==2.?mix(rgb,vec3(.72),smoothstep(.58,.8,radius)):rgb;
        gl_FragColor=vec4(color,opacity*fade*(1.-smoothstep(.72,1.,radius)));
        #include <colorspace_fragment>
      }`})
  const cloud = new THREE.Points(geometry,material)
  scene.add(cloud)
  const links = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({color:0x73ffcf,transparent:true,opacity:.64,depthTest:false}))
  const markers = new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size:6,sizeAttenuation:false,color:0x91ffda,depthTest:false,transparent:true}))
  links.renderOrder = 1
  markers.renderOrder = 2
  scene.add(links,markers)
  const vector = index => new THREE.Vector3().fromArray(positions,index*3)
  let selected = -1, locked = false, dragging = false, origin, dirty = true, filter = 'all'
  const visibility = geometry.attributes.visiblePoint
  function clear() {
    locked = false
    profile.hidden = true
    el('#portrait').replaceChildren()
    selected = -1
    links.visible = markers.visible = false
    uniforms.fade.value = 1
    tip.hidden = true
    canvas.style.cursor = 'grab'
    dirty = true
  }
  function show(index) {
    if (index === selected) return
    clear()
    if (index < 0) return
    selected = index
    const point = points[index], group = memberships[index]
    const others = new Set(group.flatMap(work => works[work][2]))
    others.delete(index)
    const center = vector(index), ends = [...others].map(vector)
    links.geometry.dispose()
    markers.geometry.dispose()
    links.geometry = new THREE.BufferGeometry().setFromPoints(ends.flatMap(end => [center,end]))
    markers.geometry = new THREE.BufferGeometry().setFromPoints([center,...ends])
    markers.visible = true
    links.visible = ends.length > 0
    uniforms.fade.value = .28
    canvas.style.cursor = 'pointer'
    tip.hidden = false
    el('#tip b').textContent = point[1]
    el('#tip p').textContent = group.slice(0,3).map(work => works[work][0]).join(' · ') + (group.length>3 ? ` 외 ${group.length-3}편` : '')
    const hair = palette[point[5] || 'unknown'][0] + (!point[5] ? '' : point[6] ? ' (프로필)' : ' (추정)')
    el('#tip small').textContent = `머리색 ${hair}  ·  함께 출연 ${others.size}명`
  }
  function select(index) {
    pending = null
    show(index)
    if(index < 0) return
    locked = true
    tip.hidden = true
    if(innerWidth < 700) collapse(true)
    const [id,name,,,,color,explicit,details] = points[index]
    const credits = memberships[index].map(workIndex => {
      const [title,,cast,parts,year] = works[workIndex]
      return {title,year,role:roles[parts[cast.indexOf(index)]]}
    }).sort((first,second)=>(second.year||0)-(first.year||0))
    const peers = new Set(memberships[index].flatMap(work => works[work][2]))
    el('#character-name').textContent = name || `#${id}`
    el('#co-stars').textContent = `함께 출연 ${format(peers.size-1)}명`
    el('#profile a').href = `https://bgm.tv/character/${id}`
    const portrait = el('#portrait')
    const image = new Image()
    image.alt = `${name} 프로필 사진`
    image.referrerPolicy = 'no-referrer'
    image.onerror = () => { if(portrait.contains(image)) portrait.textContent = '사진 없음' }
    portrait.replaceChildren(image)
    image.src = `https://api.bgm.tv/v0/characters/${id}/image?type=medium`
    const facts = el('#profile dl')
    facts.replaceChildren()
    for(const [key,label] of Object.entries(fields)) {
      let value = details[key]?.join(' · ')
      if(key==='gender') value = ({男:'남성',女:'여성'})[value] || value
      if(key==='hair_color' && color) value = palette[color][0] + (explicit ? '' : ' (추정)')
      if(!value) continue
      const term = document.createElement('dt'), description = document.createElement('dd')
      term.textContent = label
      description.textContent = value
      facts.append(term,description)
    }
    el('#profile h3').textContent = `출연작 ${credits.length}편`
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
  function applyFilter(key, cast) {
    clear()
    filter = key
    points.forEach((point,index) => visibility.array[index] = Number(cast ? cast.has(index) : key==='all' || (point[5]||'unknown')===key))
    visibility.needsUpdate = true
    for (const button of el('#legend').children) button.setAttribute('aria-pressed', String(button.dataset.key===key))
  }
  for (const [key,[label,hex]] of Object.entries({all:['전체','#79f8d1'],...palette})) {
    const button = document.createElement('button')
    button.dataset.key = key
    button.innerHTML = `<i style="background:${hex}"></i>${label}<span>${format(counts[key]||0)}</span>`
    button.onclick = () => {input.value='';applyFilter(filter===key?'all':key);if(innerWidth<700) collapse(true)}
    el('#legend').append(button)
  }
  function reset() {
    controls.autoRotate = false
    el('#spin').setAttribute('aria-pressed','false')
    input.value = ''
    results.hidden = true
    applyFilter('all')
    controls.target.set(.08,.16,0)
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
  el('#reset').onclick = reset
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
      const radius = event.pointerType==='touch'?15:kinds[index]?5:3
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
  const names = points.map(point=>normalize(point[1]||''))
  const titles = works.map(work=>normalize(`${work[0]} ${work[1]}`))
  input.disabled=false
  input.oninput = () => {
    const query=normalize(input.value)
    results.replaceChildren()
    results.hidden=!query
    if(!query){applyFilter('all');return}
    for(const [list,isWork] of [[names,false],[titles,true]]) {
      let count=0
      for(let index=0;index<list.length && count<5;index++) {
        if(!list[index].includes(query)) continue
        count++
        const button=document.createElement('button')
        const detail=document.createElement('small')
        button.textContent=isWork?works[index][0]:points[index][1]
        detail.textContent=isWork?`작품 · ${works[index][2].length}명`:works[memberships[index][0]][0]
        button.append(detail)
        button.onclick=()=>{
          reset()
          input.value=isWork?works[index][0]:points[index][1]
          if(isWork) applyFilter('work',new Set(works[index][2]))
          else {
            const offset=camera.position.clone().sub(controls.target)
            controls.target.copy(vector(index))
            camera.position.copy(controls.target).addScaledVector(offset,.7)
            controls.update();select(index)
          }
        }
        results.append(button)
      }
    }
    if(!results.childElementCount) results.textContent='검색 결과 없음'
  }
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
start().catch(error=>{console.error(error);el('#loading').textContent='지도를 불러오지 못했습니다.'})