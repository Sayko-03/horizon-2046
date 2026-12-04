import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DoubleSide, LatheGeometry, Vector2 } from 'three'
import { Environment, Lightformer } from '@react-three/drei'
import MuseumSign from './MuseumSign'
import ExhibitModel from './ExhibitModels'
import { angles, polar, displayPosition, innerRadius, outerRadius, reception } from './museumLayout'
import { rooms } from './exhibits'
const TAU=Math.PI*2
function Ring({r,w,y,color='#d9e0df',metal=.45}){return <mesh rotation={[-Math.PI/2,0,0]} position={[0,y,0]}><ringGeometry args={[r-w/2,r+w/2,128]}/><meshStandardMaterial color={color} metalness={metal} roughness={.3} side={DoubleSide}/></mesh>}
function Shell(){const geometry=useMemo(()=>new LatheGeometry(Array.from({length:45},(_,i)=>{const t=i/44*Math.PI;return new Vector2(15+8*Math.cos(t),3+8*Math.sin(t))}),128),[]);return <mesh geometry={geometry}><meshStandardMaterial color="#e2e5e1" side={DoubleSide} metalness={.25} roughness={.35}/></mesh>}
function Rail(){return <group>{[.12,1.1].map(y=><mesh key={y} position={[0,y,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[innerRadius,.045,8,128]}/><meshStandardMaterial color="#aebfc4" metalness={.8} roughness={.25}/></mesh>)}{Array.from({length:48},(_,i)=>{const p=polar(innerRadius,i*TAU/48);return <mesh key={i} position={[p.x,.55,p.z]}><cylinderGeometry args={[.035,.035,1.1,8]}/><meshStandardMaterial color="#9daeb5" metalness={.7}/></mesh>})}<mesh position={[0,.58,0]}><cylinderGeometry args={[innerRadius,innerRadius,1.02,128,1,true]}/><meshPhysicalMaterial color="#a8d9e6" transparent opacity={.22} side={DoubleSide} depthWrite={false} roughness={.12}/></mesh></group>}
function Display({i,j,onInspect,reducedMotion}){const p=displayPosition(i,j),room=rooms[i],ref=useRef();useFrame((_,d)=>{if(!reducedMotion&&ref.current)ref.current.rotation.y+=d*.18});return <group position={[p.x,0,p.z]} rotation={[0,-angles[i],0]} onClick={e=>onInspect(e,i,j)}><mesh position={[0,.5,0]}><boxGeometry args={[1.6,1,1.55]}/><meshStandardMaterial color="#e9e7df" roughness={.36}/></mesh><mesh position={[0,1.03,0]}><boxGeometry args={[1.55,.06,1.5]}/><meshStandardMaterial color="#8d9fa6" metalness={.8}/></mesh><group ref={ref} position={[0,1.65,0]}><ExhibitModel i={i} j={j}/></group><MuseumSign at={[0,.73,.785]} width={1.48} lines={[room.items[j][1],String(room.items[j][0])]} accent={room.color}/></group>}
export default function MuseumInterior({onWalk,onInspect,reducedMotion}){return <>
<color attach="background" args={['#d4e5ed']}/><hemisphereLight args={['#f5fcff','#b3b0a4',2.4]}/><directionalLight position={[5,18,7]} intensity={2.2} color="#fff5e3"/>
<Environment resolution={128}><Lightformer intensity={3} position={[0,12,0]} rotation={[Math.PI/2,0,0]} scale={[30,30,1]}/><Lightformer intensity={2} position={[0,5,-20]} scale={[30,10,1]}/></Environment>
<mesh rotation={[-Math.PI/2,0,0]} onClick={onWalk}><ringGeometry args={[innerRadius,outerRadius,128]}/><meshStandardMaterial color="#d4d2c8" roughness={.32} metalness={.12}/></mesh>
<Shell/><Rail/><mesh position={[0,1.5,0]}><cylinderGeometry args={[23,23,3,128,1,true]}/><meshStandardMaterial color="#dfe3df" side={DoubleSide} roughness={.4} metalness={.25}/></mesh>
{[8,12,16,21.8].map(r=><Ring key={r} r={r} w={.04} y={.012}/>)}
{[12,16,20].map((r,i)=><mesh key={r} rotation={[Math.PI/2,0,0]} position={[0,8.4-i*.65,0]}><torusGeometry args={[r,.045,8,128]}/><meshBasicMaterial color="#f8fcff" toneMapped={false}/></mesh>)}
<mesh position={[0,-1.2,0]}><cylinderGeometry args={[6.9,6.9,.3,96]}/><meshStandardMaterial color="#587d67" roughness={.95}/></mesh>
{Array.from({length:25},(_,i)=>{const p=polar(1.4+(i%4)*1.2,i*2.4);return <mesh key={i} position={[p.x,-.8+(i%3)*.1,p.z]} scale={[.55,.7+(i%3)*.2,.55]}><sphereGeometry args={[1,12,10]}/><meshStandardMaterial color={['#426d55','#73957a','#9bad78'][i%3]} roughness={1}/></mesh>})}
{angles.map((a,i)=>{const p=polar(21.7,a);return <group key={a}><group position={[p.x*.97,3.1,p.z*.97]} rotation={[0,-a,0]}><MuseumSign at={[0,0,0]} width={4} lines={[rooms[i].name,'HORIZON / 0'+(i+1)]} accent={rooms[i].color}/></group>{[0,1].map(j=><Display key={j} i={i} j={j} onInspect={onInspect} reducedMotion={reducedMotion}/>)}<pointLight position={[p.x*.8,5,p.z*.8]} intensity={18} distance={12} color="#fff4e5"/></group>})}
<mesh position={[reception.x,.52,reception.z]}><boxGeometry args={[reception.w,1.04,reception.d]}/><meshStandardMaterial color="#e7e5dd" metalness={.3}/></mesh>
<MuseumSign at={[0,3.5,22]} rotation={Math.PI} width={5} lines={['HORIZON 2046','THE FUTURE IS HUMAN']}/>
</>}
