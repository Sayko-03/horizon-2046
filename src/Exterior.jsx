import {useMemo,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import * as THREE from 'three'
function Slab({p,s,c='#a1aeb6',metal=.15}){return <mesh position={p}><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={.65} metalness={metal}/></mesh>}
function Terrain(){const g=useMemo(()=>{const g=new THREE.PlaneGeometry(220,180,100,85);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const edge=Math.max(0,Math.abs(x)-19)+Math.max(0,-z-22)+Math.max(0,z-42);const h=Math.min(1,edge/30)*(5+8*Math.sin(x*.075+z*.06)**2+9*Math.cos(z*.11-x*.04)**2+2*Math.sin(x*.55)*Math.cos(z*.5));p.setY(i,h-.7)}g.computeVertexNormals();return g},[]);return <mesh geometry={g} position={[0,-.4,0]}><meshStandardMaterial color="#526663" roughness={1} flatShading/></mesh>}
function Tree({p,k=1}){return <group position={p} scale={k}><mesh position={[0,1.1,0]}><cylinderGeometry args={[.1,.22,2.2,7]}/><meshStandardMaterial color="#514b41"/></mesh>{[0,1,2].map(i=><mesh key={i} position={[0,1.8+i*.65,0]}><coneGeometry args={[.95-i*.19,1.9,8]}/><meshStandardMaterial color={['#344c45','#425d50','#58705b'][i]} roughness={1}/></mesh>)}</group>}
function Water(){const ref=useRef();useFrame(({clock})=>{if(ref.current)ref.current.opacity=.72+Math.sin(clock.elapsedTime*.8)*.04});return <mesh rotation={[-Math.PI/2,0,0]} position={[0,.035,19]}><planeGeometry args={[36,20]}/><meshPhysicalMaterial ref={ref} color="#547e92" metalness={.65} roughness={.19} transparent opacity={.75}/></mesh>}
export default function Exterior(){return <group position={[0,0,110]}>
 <hemisphereLight args={['#c5dcff','#57635b',2.4]}/><directionalLight position={[-30,45,10]} color="#ffe0ae" intensity={3.5}/>
 <Terrain/><Water/>
 <Slab p={[0,-.2,0]} s={[37,.4,29]} c="#a9afb0"/><Slab p={[0,.12,19]} s={[5,.35,22]} c="#c8c4ba"/>
 {[-1,1].map(s=><group key={s}><Slab p={[s*18,.1,19]} s={[1,.3,22]} c="#aeb5b4"/>{Array.from({length:8},(_,i)=><Tree key={i} p={[s*(22+i%2*3),0,-9+i*5]} k={.8+(i%3)*.2}/>)}<Slab p={[s*11,3,-2]} s={[11,6,20]} c="#788b95"/><Slab p={[s*11,6.2,-2]} s={[12,.5,21]} c="#d2d9da"/>{Array.from({length:8},(_,i)=><Slab key={i} p={[s*(6.1+i*1.4),3,8.1]} s={[.11,5.6,.15]} c="#d4dce0"/>)}</group>)}
 <Slab p={[0,6.8,-2]} s={[35,.9,22]} c="#d0d8d8"/>
 <Slab p={[0,7.5,-5]} s={[23,.45,15]} c="#657b89"/>
 {[-1,1].map(s=><group key={s}><Slab p={[s*5.3,3.2,7.9]} s={[.65,6.4,1]} c="#d0d8d8"/><Slab p={[s*15.8,3,8.1]} s={[.35,6,.7]} c="#d0d8d8"/></group>)}
 <mesh position={[0,3,-7]}><boxGeometry args={[11,6,.15]}/><meshStandardMaterial color="#253e52" metalness={.45} roughness={.25}/></mesh>
 {Array.from({length:9},(_,i)=><Slab key={i} p={[(i-4)*1.25,3,-6.85]} s={[.035,5.8,.05]} c="#789eaf"/>)}
 <Slab p={[0,5.9,8.4]} s={[10,.5,.65]} c="#bcc7c9"/>
 <mesh position={[0,5.55,8.75]}><boxGeometry args={[9,.05,.05]}/><meshBasicMaterial color="#a9eaff"/></mesh>
 <mesh position={[0,2.8,-1]}><sphereGeometry args={[1.7,32,24]}/><meshBasicMaterial color="#80d8fa" wireframe transparent opacity={.55}/></mesh>
 {Array.from({length:12},(_,i)=><Slab key={i} p={[(i%2?1:-1)*2.7,.21,10+Math.floor(i/2)*3]} s={[.09,.03,1.6]} c="#e4f4ed"/>)}
 </group>}
