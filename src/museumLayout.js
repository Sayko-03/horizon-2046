import { rooms } from './exhibits.js'
export const eyeHeight=1.72
export const innerRadius=7
export const outerRadius=23
export const entrance={x:0,z:17,facing:0}
export const angles=rooms.map((_,i)=>-Math.PI+(i+1)*2*Math.PI/(rooms.length+1))
export const polar=(r,a)=>({x:r*Math.sin(a),z:-r*Math.cos(a)})
export const galleryStops=angles.map(a=>({...polar(15,a),facing:-a}))
export const displayPosition=(i,j)=>polar(19,angles[i]+(j? .10:-.10))
const solid=(x,z,w,d,h,color)=>({x,z,w,d,h,color})
export const reception=solid(4,18,3,1.25,1.04,'#c4cdce')
export const benches=[]
export const planters=[]
export const envelope=[]
export const vestibuleWalls=[]
export const galleryWalls=[]
export const displayBases=galleryStops.flatMap((_,i)=>[0,1].map(j=>{const {x,z}=displayPosition(i,j);return solid(x,z,1.6,1.55,1,'#e5e4df')}))
export const solids=[reception,...displayBases]
export function galleryAt({x,z}){if(Math.hypot(x,z)<13)return -1;const a=Math.atan2(x,-z);return angles.findIndex(v=>Math.abs(a-v)<.29)}
export function locationName(p){const i=galleryAt(p);return i>=0?rooms[i].name:p.z>13&&Math.abs(p.x)<5?'Entrance':'Central atrium'}
