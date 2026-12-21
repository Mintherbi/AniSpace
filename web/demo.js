export function demoMap() {
  const colors = ['blue','gold','pink','green','red','silver','purple','orange',null]
  const points = [], works = [], alternate = []
  for (let group = 0; group < 24; group++) {
    const angle = group * 2.4
    const center = [.52*Math.cos(angle), .52*Math.sin(angle), (group-12)/24]
    const cast = [], roles = []
    const spread = .09 + group*.006
    for (let slot = 0; slot < 32; slot++) {
      const index = points.length
      const z = (slot+.5)/16-1
      const radius = Math.sqrt(1-z*z)
      const direction = [radius*Math.cos(index*2.4), radius*Math.sin(index*2.4), z]
      const coords = scale => center.map((value,axis)=>Math.round((value + direction[axis]*scale)*100000))
      const color = colors[index%colors.length]
      const details = {gender:[index%2?'女':'男'], hair_color:color?[color]:[]}
      points.push([index, `Nova ${index+1}`, ...coords(spread), color, !!color, details])
      alternate.push(coords(spread/2))
      cast.push(index)
      roles.push(slot<4?'main':slot<16?'support':'guest')
    }
    works.push([`Orbit ${group+1}`, '', cast, roles, null, spread**2, spread**2, cast.length, group, spread**2/4])
  }
  return [points, works, alternate]
}
