import {useLayoutEffect,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {DoubleSide,Matrix4} from 'three'
import MuseumSign from './MuseumSign'
import {rooms} from './exhibits'
import {angles,polar} from './museumLayout'
function PortalTarget({ y, radius }) {
  return <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
    <cylinderGeometry args={[radius, radius, .75, 40]} />
    <meshBasicMaterial colorWrite={false} depthWrite={false}/>
  </mesh>
}
function Lamps({ color }) {
  const instances = useRef()
  useLayoutEffect(() => {
    const matrix = new Matrix4()
    for (let i = 0; i < 24; i++) {
      const angle = i * Math.PI / 12
      instances.current.setMatrixAt(i, matrix.makeTranslation(Math.cos(angle) * 1.43, Math.sin(angle) * 1.43, .04))
    }
    instances.current.instanceMatrix.needsUpdate = true
    instances.current.computeBoundingSphere()
  }, [])
  return <instancedMesh ref={instances} args={[undefined, undefined, 24]}>
    <sphereGeometry args={[.035, 8, 6]}/>
    <meshBasicMaterial color={color}/>
  </instancedMesh>
}
function Gate({i,enter,reduced}){const p=polar(13.5,angles[i]),ref=useRef(),c=rooms[i].color;useFrame((_,d)=>{if(ref.current&&!reduced)ref.current.rotation.z+=d*.22});return <group position={[p.x,0,p.z]} rotation={[0,-angles[i],0]} onClick={e=>{e.stopPropagation();enter(i)}}><PortalTarget y={2} radius={1.46}/><mesh position={[0,.08,0]}><cylinderGeometry args={[1.8,1.9,.16,48]}/><meshStandardMaterial color="#273c51" metalness={.75} roughness={.25}/></mesh><group position={[0,2,0]}><mesh><torusGeometry args={[1.53,.16,16,80]}/><meshStandardMaterial color="#9eb9c7" metalness={.85} roughness={.26}/></mesh><mesh><torusGeometry args={[1.36,.035,8,80]}/><meshBasicMaterial color={c} toneMapped={false}/></mesh><mesh><circleGeometry args={[1.32,64]}/><meshBasicMaterial color={c} transparent opacity={.16} side={DoubleSide} depthWrite={false}/></mesh><group ref={ref}><Lamps color={c}/></group></group><MuseumSign at={[0,3.92,0]} width={3.3} lines={[rooms[i].name,'GATE 0'+(i+1)+' / ENTER']} accent={c}/></group>}
export default function TemporalHub({enter,reduced}){const core=useRef();useFrame((_,d)=>{if(core.current&&!reduced){core.current.rotation.y+=d*.15;core.current.rotation.z+=d*.035}});return <><group position={[0,3.4,0]} ref={core}><mesh><icosahedronGeometry args={[1.9,2]}/><meshStandardMaterial color="#5791ad" metalness={.8} roughness={.23}/></mesh>{[0,1,2].map(i=><mesh key={i} rotation={[i*.8,.4,i*.7]}><torusGeometry args={[2.65+i*.35,.035,8,96]}/><meshBasicMaterial color={['#c6e9ff','#90d7e5','#dfc28b'][i]}/></mesh>)}</group>{angles.map((a,i)=><Gate key={a} i={i} enter={enter} reduced={reduced}/>)}<MuseumSign at={[0,4.8,-7]} width={5.5} lines={['THE TEMPORAL NEXUS','Eight futures. One humanity.']}/></>}
export function ReturnGate({i,enter,reduced}){const p=polar(17.3,angles[i]);return <group position={[p.x,0,p.z]} rotation={[0,Math.PI-angles[i],0]} onClick={e=>{e.stopPropagation();enter(-1)}}><PortalTarget y={1.6} radius={1.02}/><mesh position={[0,1.6,0]} rotation={[0,0,reduced?0:.03]}><torusGeometry args={[1.05,.075,12,64]}/><meshBasicMaterial color="#a3e5fa"/></mesh><mesh position={[0,1.6,0]}><circleGeometry args={[1,48]}/><meshBasicMaterial color="#7ebad2" transparent opacity={.2} side={DoubleSide}/></mesh><MuseumSign at={[0,3.1,0]} width={2.3} lines={['RETURN','Temporal Nexus']}/></group>}
