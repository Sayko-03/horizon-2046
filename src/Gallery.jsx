import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {Html, RoundedBox} from '@react-three/drei'
const offsets=[-3.8,3.8]
function Block({p,s,color='#253b50',glow=false}){return <mesh position={p}><boxGeometry args={s}/>{glow?<meshBasicMaterial color={color}/>:<meshStandardMaterial color={color} metalness={.42} roughness={.48}/>}</mesh>}
function Model({kind,future,color}){const ref=useRef();useFrame((_,d)=>{if(ref.current)ref.current.rotation.y+=d*.18});const mat=<meshStandardMaterial color={color} metalness={.55} roughness={.32} emissive={color} emissiveIntensity={.15}/>;return <group ref={ref} position={[0,2.25,0]}>
{kind===0&&<><RoundedBox args={[1.2,.25,1.2]} radius={.06}>{mat}</RoundedBox><Block p={[0,.15,0]} s={[.72,.18,.72]} color="#b9d9ed"/>{Array.from({length:8},(_,i)=><group key={i} rotation={[0,i*Math.PI/4,0]}><Block p={[.7,0,0]} s={[.42,.045,.07]} color="#c6a76c"/></group>)}{future&&<mesh><sphereGeometry args={[.95,20,14]}/><meshBasicMaterial color={color} wireframe transparent opacity={.18}/></mesh>}</>}
{kind===1&&Array.from({length:20},(_,i)=><group key={i} position={[0,(i-9.5)*.105,0]} rotation={[0,i*.45,0]}>{[-1,1].map(s=><mesh key={s} position={[s*.4,0,0]}><sphereGeometry args={[.1,12,8]}/>{mat}</mesh>)}<mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.025,.025,.8,8]}/><meshStandardMaterial color="#e5e9f2"/></mesh></group>)}
{kind===2&&<><mesh><sphereGeometry args={[.75,40,24]}/><meshStandardMaterial color="#196f9b" roughness={.65}/></mesh>{Array.from({length:13},(_,i)=><mesh key={i} position={[.65*Math.sin(i*2.4),.5*Math.sin(i*1.7),.65*Math.cos(i*2.4)]}><sphereGeometry args={[.22+(i%3)*.04,12,8]}/><meshStandardMaterial color="#63b99c"/></mesh>)}{future&&<mesh rotation={[.5,0,.4]}><torusGeometry args={[1.02,.035,10,64]}/>{mat}</mesh>}</>}
{kind===3&&<>{future?<><mesh><cylinderGeometry args={[.63,.63,1.15,8]}/>{mat}</mesh><mesh position={[0,.72,0]}><sphereGeometry args={[.63,20,12,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color="#d0e3ef" metalness={.6}/></mesh></>:<>{Array.from({length:7},(_,i)=>{const a=i*Math.PI/3;return <mesh key={i} position={i===6?[0,0,0]:[Math.cos(a)*.48,Math.sin(a)*.48,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.265,.265,.08,6]}/><meshStandardMaterial color="#d4ac51" metalness={.85} roughness={.2}/></mesh>})}<Block p={[0,-.85,-.15]} s={[1.6,.09,.8]} color="#cbb67e"/></>}</>}
{kind===4&&[-1,0,1].map(s=><group key={s} position={[s*.55,0,0]}><mesh position={[0,.45,0]}><sphereGeometry args={[.2,20,14]}/>{mat}</mesh><mesh><capsuleGeometry args={[.15,.48,6,12]}/>{mat}</mesh>{future&&<mesh position={[0,.45,0]}><sphereGeometry args={[.31,16,12]}/><meshBasicMaterial color={color} wireframe transparent opacity={.2}/></mesh>}</group>)}
</group>}
export default function Gallery({room,index,onArtifact}){return <group position={[0,0,-40]}>
 <Block p={[0,-.22,0]} s={[19,.4,18]} color="#182b3a"/><Block p={[0,7,0]} s={[19,.3,18]}/><Block p={[0,3.5,-8.8]} s={[19,7,.35]}/>{[-1,1].map(s=><Block key={s} p={[s*9.3,3.5,0]} s={[.35,7,18]}/>)}
 <pointLight position={[0,5,2]} intensity={65} color={room.color}/><directionalLight position={[0,5,7]} intensity={2.1}/>
 {Array.from({length:7},(_,i)=><group key={i}><Block p={[(i-3)*2.5,6.75,0]} s={[.045,.04,16]} color={room.color} glow/><Block p={[(i-3)*2.5,.01,0]} s={[.025,.025,16]} color="#31516a" glow/></group>)}
 <Html position={[0,5.55,-8.45]} center transform distanceFactor={8} style={{whiteSpace:'nowrap',color:room.color,fontSize:26,letterSpacing:5,fontWeight:700,pointerEvents:'none'}}>{room.tag} / ARCHIVE</Html>
 {offsets.map((x,i)=><group key={i} position={[x,0,-2.1]} onClick={e=>{e.stopPropagation();onArtifact(i)}} onPointerOver={()=>document.body.style.cursor='pointer'} onPointerOut={()=>document.body.style.cursor='default'}>
 <mesh position={[0,.48,0]}><cylinderGeometry args={[1.15,1.35,.95,48]}/><meshStandardMaterial color="#283f52" metalness={.65} roughness={.3}/></mesh>
 <mesh position={[0,.97,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[1.08,.035,8,64]}/><meshBasicMaterial color={room.color}/></mesh>
 <Model kind={index} future={i===1} color={room.color}/>
 <mesh position={[0,2.05,0]}><cylinderGeometry args={[1.35,1.35,2.2,48,1,true]}/><meshPhysicalMaterial color="#b8e4ff" transparent opacity={.07} depthWrite={false} roughness={.15}/></mesh>
 <Html position={[0,3.85,0]} center distanceFactor={10} style={{pointerEvents:'none',whiteSpace:'nowrap',background:'#08121eeb',border:'1px solid '+room.color,padding:'8px 12px',color:'#eaf4ff',textAlign:'center',fontSize:12}}><strong style={{color:room.color}}>{room.items[i][0]} / {room.items[i][2]}</strong><div>{room.items[i][1]}</div></Html>
 </group>)}
 </group>}
