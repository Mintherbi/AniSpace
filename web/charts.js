import './charts.css'

const mint = '#006e63', blue = '#346599', warm = '#b64d0a', muted = '#455d6b'
const text = (ko,en,ja) => ({ko,en,ja})[document.documentElement.lang] || en
const number = value => Number.isFinite(value) ? value.toFixed(3) : '—'
const names = () => [text('분산','Variance','分散'),text('쌍 거리','Pair distance','ペア距離'),
  text('최근접 거리','Nearest distance','最近傍距離'),text('유효 차원','Effective dimension','有効次元'),
  text('MST 길이','MST length','MST長'),text('H₁ 지속성','H₁ persistence','H₁持続性')]

function chart(parent, title, note) {
  const figure = document.createElement('figure')
  const heading = document.createElement('figcaption')
  heading.textContent = title
  const canvas = document.createElement('canvas')
  canvas.width = 560
  canvas.height = 216
  canvas.setAttribute('aria-label',`${title} · ${note}`)
  const caption = document.createElement('small')
  caption.textContent = note
  figure.append(heading,canvas,caption)
  parent.append(figure)
  const ctx = canvas.getContext('2d')
  ctx.scale(2,2)
  ctx.font = '11px system-ui, sans-serif'
  function label(value,left,top,align='left',color=muted) {
    ctx.fillStyle=color
    ctx.textAlign=align
    ctx.fillText(value,left,top)
  }
  function line(x1,y1,x2,y2,color=muted) {
    ctx.strokeStyle=color
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()
  }
  return {canvas,ctx,label,line}
}

function bars(parent,title,note,values,reference=[],rdf=false) {
  const {ctx,label,line,canvas}=chart(parent,title,note)
  const peak=Math.max(...values,...reference,rdf?1:0) || 1
  const width=238/values.length
  const top=value=>85-76*value/peak
  line(36,85,274,85,'#53616c')
  label(rdf?peak.toFixed(1):`${(peak*100).toFixed(0)}%`,32,13,'right')
  for(const tick of [0,1,2]) label(tick,36+119*tick,101,'center')
  values.forEach((value,index)=>{
    const left=36+index*width
    ctx.fillStyle=mint
    if(value!==null) ctx.fillRect(left+1,top(value),width-2,85-top(value))
    else label('×',left+width/2,81,'center')
    if(reference.length) line(left,top(reference[index]),left+width,top(reference[index]),warm)
  })
  if(rdf) line(36,top(1),274,top(1),warm)
  canvas.onpointermove=event=>{
    const index=Math.floor((event.offsetX*280/canvas.clientWidth-36)/width)
    canvas.title=index>=0 && index<values.length ? `${(index/10).toFixed(1)}–${((index+1)/10).toFixed(1)}: ${number(values[index])}${reference.length?' / '+number(reference[index]):''}` : ''
  }
}

function geometry(parent,data,base,focus) {
  const metrics=names()
  const note=text('민트: 관측 · 주황: 무작위','Mint: observed · Orange: random','ミント: 観測 · オレンジ: 無作為')
  for(const index of [0,1]) bars(parent,`${metrics[index+1]} · μ ${number(data.metrics[index+1])}`,note,data.hist[index],base.hist[index])
  const sorted=data.eccentricity.map((value,index)=>({value,index})).sort((left,right)=>left.value-right.value)
  const rank=sorted.findIndex(item=>item.index===focus)
  const {ctx,line,label}=chart(parent,text('캐릭터 평균 거리','Character eccentricity','平均距離'),
    `${text('선택','Selected','選択')} ${number(data.eccentricity[focus])} · ${rank+1}/${sorted.length}`)
  const width=265/sorted.length
  const peak=sorted.at(-1).value || 1
  sorted.forEach(({value},index)=>{
    ctx.fillStyle=blue
    ctx.fillRect(7+index*width,85-75*value/peak,Math.max(.6,width*.85),75*value/peak)
  })
  const left=7+(rank+.43)*width
  ctx.lineWidth=3
  line(left,85,left,85-75*sorted[rank].value/peak,mint)
  label(number(sorted[0].value),7,101);label(number(sorted.at(-1).value),272,101,'right')
  const spectrum=chart(parent,text('고유값 스펙트럼','Eigenvalue spectrum','固有値スペクトル'),
    `${metrics[3]} ${number(data.metrics[3])} · PC1 ${(100*data.spectrum[0]).toFixed(1)}%`)
  spectrum.ctx.fillStyle=mint
  data.spectrum.forEach((share,axis)=>spectrum.ctx.fillRect(15+axis*8,86-80*share,6,80*share))
  spectrum.line(15,86,271,86)
  spectrum.label('1',15,101);spectrum.label('32',271,101,'right')
  spectrum.label('100%',271,12,'right')
}

function interaction(parent,data,base,focus) {
  bars(parent,'RDF · g(r)',text('주황: 무작위 기준 1 · ×: 기준 없음','Orange: baseline 1 · ×: no baseline','オレンジ: 基準1 · ×: 基準なし'),
    data.hist[0].map((value,index)=>base.hist[0][index]?value/base.hist[0][index]:null),[],true)
  const {canvas,ctx,label,line}=chart(parent,text('거리 히트맵','Distance heatmap','距離ヒートマップ'),
    text('단일 연결 군집순 · 주황: 선택','Single linkage · Orange: selected','単連結順 · オレンジ: 選択'))
  const size=data.order.length, bytes=atob(data.heat)
  const grid=document.createElement('canvas')
  grid.width=grid.height=size
  const matrix=grid.getContext('2d'), image=matrix.createImageData(size,size)
  for(let index=0;index<bytes.length;index++) {
    const ratio=bytes.charCodeAt(index)/255
    image.data.set([16+105*ratio,30+218*ratio,50+159*ratio,255],4*index)
  }
  matrix.putImageData(image,0,0)
  ctx.imageSmoothingEnabled=size>104
  ctx.drawImage(grid,38,2,104,104)
  const selected=104*(data.order.indexOf(focus)+.5)/size
  line(38+selected,2,38+selected,106,warm);line(38,2+selected,142,2+selected,warm)
  const scale=ctx.createLinearGradient(165,0,255,0)
  scale.addColorStop(0,'#101e32');scale.addColorStop(1,'#79f8d1')
  ctx.fillStyle=scale;ctx.fillRect(165,48,90,8)
  label('0',165,72);label('2',255,72,'right')
  canvas.onpointermove=event=>{
    const col=Math.floor((event.offsetX*280/canvas.clientWidth-38)*size/104)
    const row=Math.floor((event.offsetY*108/canvas.clientHeight-2)*size/104)
    canvas.title=row>=0&&col>=0&&row<size&&col<size?`#${data.ids[data.order[row]]} ↔ #${data.ids[data.order[col]]} ≈ ${number(bytes.charCodeAt(row*size+col)/127.5)}`:''
  }
}

function topology(parent,data) {
  const intervals=[...data.mst.map(end=>[0,end]),...data.cycles]
  const note=`H₀ ${data.mst.length} · H₁ ${data.cycles.length}`
  const diagram=chart(parent,text('지속성 다이어그램','Persistence diagram','持続図'),note)
  const barcode=chart(parent,text('바코드','Barcode','バーコード'),note)
  const peak=Math.max(...intervals.map(pair=>pair[1]))||1
  diagram.line(85,88,167,6)
  diagram.line(85,88,167,88);diagram.line(85,88,85,6)
  diagram.label('Birth',126,103,'center');diagram.label('Death',76,49,'right')
  diagram.label(number(peak),173,12)
  intervals.forEach(([start,end],index)=>{
    const color=index<data.mst.length?blue:mint
    diagram.ctx.fillStyle=color
    diagram.ctx.fillRect(83+82*start/peak,86-82*end/peak,4,4)
    const top=5+81*(index+.5)/intervals.length
    barcode.line(8+260*start/peak,top,8+260*end/peak,top,color)
  })
  barcode.label('0',8,102);barcode.label(number(peak),270,102,'right')
  const mst=chart(parent,text('MST 간선 길이','MST edge lengths','MSTの辺の長さ'),`Σ ${number(data.metrics[4])}`)
  data.mst.forEach((value,index)=>{
    const width=264/data.mst.length
    mst.ctx.fillStyle=blue
    mst.ctx.fillRect(8+index*width,86-80*value/peak,width*.9,80*value/peak)
  })
  mst.label(number(data.mst[0]),8,102);mst.label(number(data.mst.at(-1)),272,102,'right')
}

function statistics(parent,data,base,draws) {
  const scores=data.metrics.map((value,index)=>base.sd[index]>0?(value-base.mean[index])/base.sd[index]:null)
  const scale=Math.max(1,...scores.map(Math.abs))
  const {ctx,label,line}=chart(parent,'Z-score',`${text('동일 인원 무작위','Same-size random casts','同人数の無作為抽出')} × ${draws}`)
  line(174,1,174,107)
  const metrics=names()
  scores.forEach((value,index)=>{
    const top=4+index*17
    label(metrics[index],1,top+10)
    if(value!==null) {
      ctx.fillStyle=value<0?warm:mint
      ctx.fillRect(174,top,60*value/scale,10)
    }
    label(number(value),279,top+10,'right')
  })
  const table=chart(parent,text('관측값과 무작위 기준','Observed vs random','観測値と無作為基準'),text('관측 / 평균 / 표준편차','Observed / Mean / SD','観測 / 平均 / 標準偏差'))
  data.metrics.forEach((value,index)=>{
    const top=14+index*17
    table.label(metrics[index],1,top)
    table.label(number(value),158,top,'right',mint)
    table.label(number(base.mean[index]),216,top,'right')
    table.label(number(base.sd[index]),279,top,'right')
  })
  const percentile=chart(parent,text('무작위 기준 백분위','Null percentile','無作為基準の百分位'),
    text('중앙선: 50백분위','Center: 50th percentile','中央線: 50パーセンタイル'))
  data.percentiles.forEach((value,index)=>{
    const top=4+index*17
    percentile.label(metrics[index],1,top+10)
    percentile.ctx.fillStyle=blue
    percentile.ctx.fillRect(114,top,value*1.2,10)
    percentile.label(value.toFixed(1),279,top+10,'right')
  })
  percentile.line(174,1,174,107,warm)
}

export function setupCharts({points,casts,clusters,clusterColors,clusterName,readMap,workId}) {
  const nav=document.querySelector('#analysis-tabs'), picker=document.querySelector('#analysis-work')
  const panel=document.querySelector('#analysis-charts'), overview=document.querySelector('#cast-plots')
  const renderers=[null,geometry,interaction,topology,statistics]
  let current=0, selected, works=[], loading, revision=0
  function distribution(cast) {
    const counts=clusterColors.map(()=>0)
    for(const index of cast) counts[clusters[index]-1]++
    const peak=Math.max(...counts)
    const grid=document.createElement('div')
    grid.className='cluster-grid'
    counts.forEach((count,i)=>{
      const cell=document.createElement('div')
      cell.style.setProperty('--color',clusterColors[i])
      cell.style.setProperty('--heat',count ? `${25+75*count/peak}%` : '0%')
      cell.title=`${clusterName(i+1)} · ${count}`
      cell.setAttribute('aria-label',cell.title)
      cell.setAttribute('role','img')
      if(clusters[selected]===i+1) cell.className='selected'
      const value=document.createElement('b')
      value.textContent=count
      cell.append(value)
      grid.append(cell)
    })
    panel.replaceChildren(grid)
  }
  async function render() {
    const token=++revision
    overview.hidden=current!==0
    panel.hidden=picker.hidden=current===0
    Array.from(nav.children).forEach((button,index)=>button.setAttribute('aria-pressed',String(index===current)))
    if(!current) return
    const work=Number(picker.value), cast=casts[work]
    if(current===1 && clusters && cast?.length) {
      distribution(cast)
      return
    }
    if(!cast || cast.length<2) {
      panel.textContent=text('좌표가 2명 이상 필요합니다.','At least two mapped characters required.','座標が2人分以上必要です。')
      return
    }
    panel.textContent='32D …'
    try {
      loading ??= fetch(import.meta.env.DEV?'/plots.json.gz':'./assets/plots.json.gz').then(async response=>{
        if(!response.ok) throw Error('Missing plot data')
        return readMap(await response.blob())
      }).catch(error=>{loading=null;throw error})
      const payload=await loading
      if(token!==revision) return
      const data=payload.stats[workId(work)]
      if(!data || data.ids.length!==cast.length || cast.some((cid,index)=>points[cid][0]!==data.ids[index])) throw Error('Cast mismatch')
      panel.replaceChildren()
      renderers[clusters?current-1:current](panel,data,payload.null[cast.length],cast.indexOf(selected),payload.draws)
      panel.scrollLeft=0
    } catch(error) {
      if(token===revision) panel.textContent=text('일치하는 32D 분석 데이터가 없습니다.','No matching 32D analysis data.','対応する32D分析データがありません。')
      console.error(error)
    }
  }
  function translate() {
    const tabs=[text('개요','Overview','概要'),text('기하','Geometry','幾何'),text('상호작용','Interaction','相互作用'),text('위상','Topology','位相'),text('통계','Statistics','統計')]
    if(clusters) tabs.splice(1,0,text('군집 분포','Clusters','クラスタ分布'))
    picker.setAttribute('aria-label',text('분석 작품','Selected title','分析作品'))
    nav.replaceChildren(...tabs.map((name,index)=>{
      const button=document.createElement('button')
      button.textContent=name
      button.onclick=()=>{current=index;render()}
      return button
    }))
    render()
  }
  picker.onchange=render
  translate()
  window.addEventListener('languagechange',translate)
  return {
    focus(index,indices) {
      selected=index
      works=indices
      const previous=picker.value ? Number(picker.value) : -1
      picker.replaceChildren(...works.map(work=>new Option('',work)))
      const best=works.includes(previous)?previous:works.find(work=>casts[work].length>=2)??works[0]
      if(best!==undefined) picker.value=String(best)
      render()
    },
    labels(plots) {
      plots.forEach((plot,index)=>{
        if(picker.options[index]) picker.options[index].textContent=`${casts[works[index]].length} · ${plot.title}`
      })
    }
  }
}