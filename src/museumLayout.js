import {labFixtures,labNPCs} from './intelligenceLayout.js'
import {rooms} from './exhibits.js'
export const eyeHeight=1.72
export const innerRadius=7
export const outerRadius=48
export const entrance={x:0,z:15,facing:0}
export const angles=rooms.map((_,i)=>-Math.PI+(i+1)*2*Math.PI/(rooms.length+1))
export const polar=(r,a)=>({x:r*Math.sin(a),z:-r*Math.cos(a)})
export const localPoint=(i,x,r)=>({x:x*Math.cos(angles[i])+r*Math.sin(angles[i]),z:x*Math.sin(angles[i])-r*Math.cos(angles[i])})
export const galleryStops=angles.map(a=>({...polar(25,a),facing:-a}))
export const displayPosition=(i,j)=>localPoint(i,j%2===0?-6:6,j<2?32:22)
export const staffPosition=i=>localPoint(i,6.7,27)
export const memoryPosition=i=>localPoint(i,-6.7,27)
const solid=(x,z,w,d,h,color)=>({x,z,w,d,h,color})
export const reception=solid(4,15,3,1.25,1.04,'#c4cdce')
export const benches=[],planters=[],envelope=[],vestibuleWalls=[]
// Walls share this oriented local geometry with collision checks.
export const roomWalls=angles.flatMap((a,i)=>[
{ i,x:-9,r:31,w:.35,d:30,h:8 },{i,x:9,r:31,w:.35,d:30,h:8},
{i,x:0,r:46,w:18.35,d:.35,h:8},
{i,x:-5.75,r:16,w:6.5,d:.35,h:8},{i,x:5.75,r:16,w:6.5,d:.35,h:8}
].map(o=>({...o,a,...localPoint(i,o.x,o.r),lx:o.x})))
export const galleryWalls=roomWalls
export const installationPosition=i=>localPoint(i,0,39)
export const installationSolids=angles.map((a,i)=>({i,x:0,r:39,lx:0,w:i===6?9:7,d:7,a,...localPoint(i,0,39)}))
export const labSolids=[...labFixtures,...labNPCs.map(n=>({x:n.x,r:n.r-1.65,w:.8,d:.8}))].map(o=>({...o,i:0,a:angles[0],lx:o.x,...localPoint(0,o.x,o.r)}))
export const displayBases=galleryStops.flatMap((_,i)=>i===0?[]:rooms[i].items.map((_,j)=>{const p=displayPosition(i,j);return solid(p.x,p.z,1.85,1.85,1,'#e5e4df')}))
export const solids=[reception,...displayBases,...angles.flatMap((_,i)=>[staffPosition(i),memoryPosition(i)].map(p=>solid(p.x,p.z,.85,.85,1.8,'#fff')))]
export function galleryAt(p){return angles.findIndex(a=>{const x=p.x*Math.cos(a)+p.z*Math.sin(a),r=p.x*Math.sin(a)-p.z*Math.cos(a);return Math.abs(x)<8.8&&r>16&&r<46})}
export function locationName(p){const i=galleryAt(p);return i>=0?rooms[i].name:p.z>12&&Math.abs(p.x)<5?'Entrance':'Central atrium'}
