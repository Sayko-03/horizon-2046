import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Architecture({selected}) {
 const rings=useRef()
 const particles=useMemo(()=>{const a=new Float32Array(240*3);for(let i=0;i<240;i++){const t=i*2.39996,r=3+(i%17)*.65;a[i*3]=Math.cos(t)*r;a[i*3+1]=.5+(i%23)*.29;a[i*3+2]=Math.sin(t)*r}return a},[])
 useFrame((_,d)=>{if(rings.current)rings.current.rotation.y+=d*.07})
 return <group>
  <group ref={rings}>{[0,1,2].map(i=><mesh key={i} position={[0,3.1,0]} rotation={[.45+i*.63,i*.9,.25]}><torusGeometry args={[2.15+i*.18,.014,6,100]}/><meshBasicMaterial color="#74dcff" transparent opacity={.48}/></mesh>)}</group>
  <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[particles,3]}/></bufferGeometry><pointsMaterial color="#8cc8ff" size={.028} transparent opacity={.48} depthWrite={false}/></points>
  {Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return <group key={i} rotation={[0,a,0]}>
   <mesh position={[0,7.35,-7.2]}><boxGeometry args={[.16,.23,14.4]}/><meshStandardMaterial color="#26384b" metalness={.6} roughness={.4}/></mesh>
   <mesh position={[0,7.21,-10.3]}><boxGeometry args={[.045,.025,5.2]}/><meshBasicMaterial color="#75c9ef"/></mesh>
   <mesh position={[0,.035,-11.7]}><boxGeometry args={[.025,.02,4.1]}/><meshBasicMaterial color="#244b68"/></mesh>
  </group>})}
  {Array.from({length:5},(_,i)=>{const a=(i-2)*Math.PI/5;return <group key={i} position={[Math.sin(a)*10,0,-Math.cos(a)*10]} rotation={[0,-a,0]}>
   {[-1,1].map(s=><group key={s} position={[s*1.9,0,.25]}><mesh position={[0,2.8,0]}><boxGeometry args={[.32,5.6,.8]}/><meshStandardMaterial color="#34485d" metalness={.7} roughness={.35}/></mesh><mesh position={[0,2.8,.42]}><boxGeometry args={[.045,4.8,.02]}/><meshBasicMaterial color={selected===i?'#e0fbff':'#4785a7'}/></mesh></group>)}
   <mesh position={[0,5.65,0]}><boxGeometry args={[4.1,.42,.85]}/><meshStandardMaterial color="#354b60" metalness={.5}/></mesh>
   <mesh position={[0,5.43,.47]}><boxGeometry args={[3.65,.035,.025]}/><meshBasicMaterial color="#66c3f2"/></mesh>
   {[-1,1].map(s=><mesh key={s} position={[s*1.42,.025,2.85]}><boxGeometry args={[.045,.025,3.2]}/><meshBasicMaterial color={selected===i?'#a4eaff':'#286a90'}/></mesh>)}
  </group>})}
 </group>
}
