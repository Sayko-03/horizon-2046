import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
const labels=['AI / COMPUTING','DNA / MEDICINE','EARTH / CLIMATE','SPACE / DISCOVERY','PEOPLE / SOCIETY']
const colors=['#4ccfff','#ff8da9','#63ebba','#a694ff','#ffcc80']
function Artifact({i,selected,select}){
 const spin=useRef();const a=(i-2)*Math.PI/5;const x=Math.sin(a)*7.6,z=-Math.cos(a)*7.6
 useFrame((_,d)=>{if(spin.current)spin.current.rotation.y+=d*.3})
 const mat=<meshStandardMaterial color={colors[i]} emissive={colors[i]} emissiveIntensity={.3} metalness={.5} roughness={.35}/>
 return <group position={[x,0,z]} rotation={[0,-a,0]} onClick={e=>{e.stopPropagation();select(i)}}>
 <mesh position={[1.95,.42,0]}><cylinderGeometry args={[.48,.65,.84,32]}/><meshStandardMaterial color="#22384a" metalness={.7} roughness={.3}/></mesh>
 <mesh position={[1.95,.86,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[.45,.023,8,48]}/><meshBasicMaterial color={colors[i]}/></mesh>
 <group position={[1.95,1.55,0]} ref={spin}>
 {i===0&&<><mesh><boxGeometry args={[.65,.65,.65]}/>{mat}</mesh>{[-1,1].map(s=><mesh key={s} position={[s*.39,0,0]}><boxGeometry args={[.12,.48,.48]}/><meshBasicMaterial color="#d7f9ff"/></mesh>)}</>}
 {i===1&&Array.from({length:12},(_,j)=><group key={j} position={[0,(j-5.5)*.09,0]} rotation={[0,j*.55,0]}>{[-1,1].map(s=><mesh key={s} position={[s*.23,0,0]}><sphereGeometry args={[.075,10,8]}/>{mat}</mesh>)}<mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.018,.018,.46,8]}/><meshBasicMaterial color="#e6f8ff"/></mesh></group>)}
 {i===2&&<><mesh><sphereGeometry args={[.42,24,16]}/>{mat}</mesh><mesh rotation={[.5,0,0]}><torusGeometry args={[.56,.025,8,48]}/><meshBasicMaterial color="#e0fff3"/></mesh></>}
 {i===3&&<><mesh rotation={[.3,0,0]}><cylinderGeometry args={[.44,.44,.1,6]}/>{mat}</mesh><mesh position={[0,-.28,0]}><boxGeometry args={[.8,.08,.5]}/><meshStandardMaterial color="#e8c674" metalness={.8}/></mesh></>}
 {i===4&&[-1,0,1].map(s=><group key={s} position={[s*.3,0,0]}><mesh position={[0,.25,0]}><sphereGeometry args={[.12,12,10]}/>{mat}</mesh><mesh><capsuleGeometry args={[.09,.25,4,8]}/>{mat}</mesh></group>)}
 </group>
 <Html position={[0,5.25,.2]} center distanceFactor={10} style={{pointerEvents:'none',whiteSpace:'nowrap',color:colors[i],fontSize:'10px',letterSpacing:'2px',background:'#07131de0',padding:'5px 10px',border:'1px solid '+colors[i],opacity:selected===null||selected===i?1:.5}}>{labels[i]}</Html>
 </group>
}
export default function Artifacts(props){return <>{labels.map((_,i)=><Artifact key={i} i={i} {...props}/>)}</>}
