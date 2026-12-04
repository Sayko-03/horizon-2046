import { useMemo, useEffect } from 'react'
import { CatmullRomCurve3, Vector3, CanvasTexture, SRGBColorSpace } from 'three'
import { galleryStops } from './museumLayout'
function Arc({x,z,width=7,height=5.8,color='#eeeae2',radius=.17}){
 const curve=useMemo(()=>new CatmullRomCurve3([[-width/2,0],[-width/2,height*.55],[-width*.39,height*.87],[0,height],[width*.39,height*.87],[width/2,height*.55],[width/2,0]].map(([a,b])=>new Vector3(a,b,0))),[width,height])
 return <mesh position={[x,0,z]}><tubeGeometry args={[curve,48,radius,8,false]}/><meshStandardMaterial color={color} roughness={.35} metalness={.2}/></mesh>
}
function Ribbon({z, offset=0, color='#f8f5ed',glow=false}){
 const curve=useMemo(()=>new CatmullRomCurve3(Array.from({length:25},(_,i)=>{const x=-29+i*58/24;return new Vector3(x,5.96+Math.cos(x*.17+offset)*.42,z+Math.sin(x*.14+offset)*.65)})),[z,offset])
 return <mesh><tubeGeometry args={[curve,100,glow?.035:.13,8,false]}/>{glow?<meshBasicMaterial color={color} toneMapped={false}/>:<meshStandardMaterial color={color} roughness={.35} metalness={.3}/>}</mesh>
}
function WallArt(){
 const map=useMemo(()=>{const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=512;const c=canvas.getContext('2d');c.fillStyle='#e5e2da';c.fillRect(0,0,2048,512);c.strokeStyle='#b7c3c7';c.lineWidth=2;for(let j=0;j<18;j++){c.beginPath();for(let x=0;x<=2048;x+=8){const y=256+Math.sin(x*.004+j*.27)*95+Math.sin(x*.009+j*.2)*30+(j-9)*7;if(x===0)c.moveTo(x,y);else c.lineTo(x,y)}c.stroke()}c.fillStyle='#253a46';c.font='300 94px Arial';c.fillText('THE FUTURE IS HUMAN',100,230);c.font='26px Arial';c.fillText('2006   /   2046     •     A LIVING ARCHIVE OF HUMAN ACHIEVEMENT',105,295);const t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;return t},[])
 useEffect(()=>()=>map.dispose(),[map])
 return <mesh position={[0,3.1,14.77]} rotation={[0,Math.PI,0]}><planeGeometry args={[15,3.75]}/><meshBasicMaterial map={map}/></mesh>
}
export default function PremiumArchitecture(){return <>
 <WallArt/>
 {[-4.3,1.3,4.3].map((z,i)=><group key={z}><Ribbon z={z} offset={i}/><Ribbon z={z} offset={i} glow color="#e4f5ff"/></group>)}
 {galleryStops.map(({x},i)=><group key={x}><Arc x={x} z={-8.25} width={6.4} height={4.82} radius={.1}/><mesh position={[x,4.9,-11.8]}><boxGeometry args={[7,.035,2.5]}/><meshBasicMaterial color="#f7f2e6" toneMapped={false}/></mesh><pointLight position={[x,4.6,-10.5]} color="#fff4de" intensity={12} distance={9}/><mesh position={[x,3.1,-14.6]}><planeGeometry args={[10.8,4.8]}/><meshStandardMaterial color={i%2?'#d5d8d3':'#c9d1d1'} roughness={.56}/></mesh></group>)}
 {[-1,1].map(s=><group key={s}>{Array.from({length:8},(_,i)=><mesh key={i} position={[s*29.73,3.3,-13+i*3.7]}><boxGeometry args={[.12,6.3,.06]}/><meshStandardMaterial color="#a8b4b7" metalness={.5} roughness={.4}/></mesh>)}<mesh position={[s*29.76,1.1,0]}><boxGeometry args={[.12,.06,29]}/><meshBasicMaterial color="#d1dce1"/></mesh></group>)}
 </>}
