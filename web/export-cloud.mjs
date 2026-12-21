import {copyFileSync, readFileSync, writeFileSync} from 'node:fs'
import {gunzipSync, gzipSync} from 'node:zlib'

const [points,works,umap,clusters] = JSON.parse(gunzipSync(readFileSync('public/map.json.gz')))
if (clusters?.length !== points.length) throw Error('Missing cluster labels; rerun export_map.py')
if (!points.length || points.length !== umap.length) throw Error('Invalid projection lengths')
const rows = points.map(([id,,x,y,z,hair],index) => {
  const [u,v,w] = umap[index]
  const row = [id,x,y,z,u,v,w]
  if (id <= 0 || !row.every(Number.isSafeInteger)) throw Error(`Invalid point ${index}`)
  return [...row,hair]
})
const mapped = works.filter(work => work[2].length)
const casts = mapped.map(work => work[2])
const subjectIds = mapped.map(work => work[8])
const variances = mapped.map(work => [work[6],work[9]])
writeFileSync('dist/cloud.json.gz',gzipSync(JSON.stringify({rows,casts,subjectIds,variances,clusters})))
copyFileSync('public/plots.json.gz','dist/assets/plots.json.gz')
copyFileSync('public/clusters.json','dist/assets/clusters.json')
