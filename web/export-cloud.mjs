import {readFileSync, writeFileSync} from 'node:fs'
import {gunzipSync, gzipSync} from 'node:zlib'

const [points,,umap] = JSON.parse(gunzipSync(readFileSync('public/map.json.gz')))
if (!points.length || points.length !== umap.length) throw Error('Invalid projection lengths')
const rows = points.map(([id,,x,y,z],index) => {
  const [u,v,w] = umap[index]
  const row = [id,x,y,z,u,v,w]
  if (id <= 0 || !row.every(Number.isSafeInteger)) throw Error(`Invalid point ${index}`)
  return row
})
writeFileSync('dist/cloud.json.gz',gzipSync(JSON.stringify(rows)))
