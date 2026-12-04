import {stationFixtures,npcSets,npcPost} from './stationData.js'
import {rooms} from './exhibits.js'
export const eyeHeight=1.72
export const innerRadius=7
export const outerRadius=48
export const entrance={x:0,z:15,facing:0}
export const vaultPosition={x:0,z:10,facing:0}
export const angles=rooms.map((_,i)=>-Math.PI+(i+1)*2*Math.PI/(rooms.length+1))
export const polar=(r,a)=>({x:r*Math.sin(a),z:-r*Math.cos(a)})
export const localPoint=(i,x,r)=>({x:x*Math.cos(angles[i])+r*Math.sin(angles[i]),z:x*Math.sin(angles[i])-r*Math.cos(angles[i])})
export const galleryStops=angles.map(a=>({...polar(25,a),facing:-a}))
export const displayPosition=(i,j)=>localPoint(i,j%2===0?-6:6,j<2?32:22)
export const staffPosition=i=>localPoint(i,6.7,27)
export const memoryPosition=i=>localPoint(i,-7.7,30.6)
const solid=(x,z,w,d,h,color)=>({x,z,w,d,h,color})
export const reception=solid(4,15,3,1.25,1.04,'#c4cdce')
export const benches=[],planters=[],envelope=[],vestibuleWalls=[]
// Width changes create alcoves, wider demonstration halls and tapered entries.
const depths = [16, 24, 34, 46]
export const roomWidths = [
  [9, 9.8, 9.35], [8.65, 9.75, 10.2], [9.35, 10.3, 11.1], [8.6, 9, 10.8],
  [10.15, 9.2, 10.15], [9.4, 9.95, 9.05], [10.25, 10.9, 11.4], [9.2, 10.6, 9.55],
]
export const roomWidthAt = (i, r) => roomWidths[i][r < 24 ? 0 : r < 34 ? 1 : 2]
export function insideWorld(i, p) {
  const a = angles[i]
  const x = p.x * Math.cos(a) + p.z * Math.sin(a)
  const r = p.x * Math.sin(a) - p.z * Math.cos(a)
  return r > 16 && r < 46 && Math.abs(x) < roomWidthAt(i, r)
}
// Walls share this oriented local geometry with collision checks.
export const roomWalls = angles.flatMap((a, i) => {
  const widths = roomWidths[i]
  const lateral = [-1, 1].flatMap(side => widths.flatMap((width, j) => [
    { x: side * width, r: (depths[j] + depths[j + 1]) / 2, w: .35, d: depths[j + 1] - depths[j] + .3 },
    ...(j ? [{ x: side * (width + widths[j - 1]) / 2, r: depths[j], w: Math.abs(width - widths[j - 1]) + .35, d: .35 }] : []),
  ]))
  const boundary = [
    { x: 0, r: 46, w: 2 * widths[2] + .35, d: .35 },
    ...[-1, 1].map(side => ({ x: side * (widths[0] + 2.5) / 2, r: 16, w: widths[0] - 2.5, d: .35 })),
  ]
  return [...lateral, ...boundary].map(o => ({ ...o, i, a, h: 8, ...localPoint(i, o.x, o.r), lx: o.x }))
})
export const galleryWalls=roomWalls
export const installationPosition=i=>localPoint(i,0,39)
export const installationSolids=angles.map((a,i)=>({i,x:0,r:39,lx:0,w:i===6?9:7,d:7,a,...localPoint(i,0,39)}))
export const labSolids=angles.flatMap((a,i)=>[...stationFixtures(i),...npcSets[i].map(npcPost)].map(o=>({...o,i,a,lx:o.x,...localPoint(i,o.x,o.r)})))
export const displayBases=[]
export const solids=[reception,...displayBases,...angles.flatMap((_,i)=>[memoryPosition(i)].map(p=>solid(p.x,p.z,.85,.85,1.8,'#fff')))]
export function galleryAt(p){return angles.findIndex((_, i) => insideWorld(i, p))}
export function locationName(p){const i=galleryAt(p);return i>=0?rooms[i].name:p.z>12&&Math.abs(p.x)<5?'Entrance':'Central atrium'}
