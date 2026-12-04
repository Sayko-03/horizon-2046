import StationDialog from './StationDialog'
import LabNPCDialog from './LabNPCDialog'
import {stationSets,npcSets,departmentNames,stationTarget} from './stationData'
import {localPoint} from './museumLayout'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import './App.css'
import FPSMuseum from './FPSMuseum'
import TemporalTransition from './TemporalTransition'
import VisitorTools, {Minimap, ArtifactViewer, Ambient} from './VisitorTools'
import {loadProgress, addUnique, unlock} from './visitorProgress'
import { rooms } from './exhibits'
import { entrance, galleryStops } from './museumLayout'
import Exterior from './Exterior'
import Gallery from './Gallery'
import Artifacts from './Artifacts'
import Architecture from './Architecture'


const pos=i=>{const a=(i-2)*Math.PI/5;return [Math.sin(a)*10,0,-Math.cos(a)*10]}
function Ring({radius,y=0,color='#39b9ed',thick=.025}){return <mesh position={[0,y,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[radius,thick,8,96]}/><meshBasicMaterial color={color}/></mesh>}
function Portal({room,i,select,active}){const [hover,setHover]=useState(false);const [x,,z]=pos(i);return <group position={[x,0,z]} rotation={[0,Math.atan2(-x,-z),0]} onClick={e=>{e.stopPropagation();select(i)}} onPointerOver={e=>{e.stopPropagation();setHover(true);document.body.style.cursor='pointer'}} onPointerOut={()=>{setHover(false);document.body.style.cursor='default'}}>
 <RoundedBox args={[3.2,5.4,.55]} radius={.14} position={[0,2.7,0]}><meshStandardMaterial color="#142437" metalness={.65} roughness={.35}/></RoundedBox>
 <RoundedBox args={[2.65,4.65,.12]} radius={.12} position={[0,2.7,.31]}><meshBasicMaterial color={room.color}/></RoundedBox>
 <RoundedBox args={[2.47,4.43,.16]} radius={.1} position={[0,2.7,.4]}><meshStandardMaterial color="#081320" emissive={room.color} emissiveIntensity={hover||active ? .3 : .09}/></RoundedBox>
 <mesh position={[0,2.9,.51]}><octahedronGeometry args={[.72,0]}/><meshBasicMaterial color={room.color} wireframe/></mesh>
 <mesh position={[0,1.2,.51]}><planeGeometry args={[1.5,.05]}/><meshBasicMaterial color={room.color}/></mesh>
 <mesh position={[0,.13,1.15]}><boxGeometry args={[3.2,.18,2.7]}/><meshStandardMaterial color="#1b3046"/></mesh>
 <mesh position={[0,.24,1.95]}><boxGeometry args={[2.6,.025,.045]}/><meshBasicMaterial color={room.color}/></mesh>
 </group>}
function Core(){const globe=useRef();useFrame((_,d)=>{if(globe.current)globe.current.rotation.y+=d*.22});return <group><mesh position={[0,.22,0]}><cylinderGeometry args={[2.7,3.1,.44,64]}/><meshStandardMaterial color="#172a40" metalness={.7} roughness={.3}/></mesh><Ring radius={2.55} y={.45} thick={.04}/><Ring radius={3.5} y={.03}/><Float speed={1.5} floatIntensity={.25}><group ref={globe} position={[0,2.75,0]}><mesh><sphereGeometry args={[1.65,32,24]}/><meshBasicMaterial color="#50d8ff" wireframe transparent opacity={.36}/></mesh><mesh><icosahedronGeometry args={[1.34,1]}/><meshStandardMaterial color="#0c4875" emissive="#1077a8" emissiveIntensity={.45} transparent opacity={.45}/></mesh><mesh rotation={[.7,0,.4]}><torusGeometry args={[2,.025,8,96]}/><meshBasicMaterial color="#b2efff"/></mesh></group></Float></group>}
function Camera({selected,stage}){const target=useRef(new THREE.Vector3(0,2,-3));useFrame(({camera},d)=>{const p=selected===null?[0,4.8,13.2]:pos(selected);const inRoom=stage==='gallery';const outside=stage==='exterior'||stage==='arrival';const goal=outside?new THREE.Vector3(...(stage==="arrival"?[0,3.1,126]:[17,10,148])):inRoom?new THREE.Vector3(0,3.5,-32):selected===null?new THREE.Vector3(...p):new THREE.Vector3(p[0]*.72,2.85,p[2]*.72);const look=outside?new THREE.Vector3(0,3,110):inRoom?new THREE.Vector3(0,2.5,-43):selected===null?new THREE.Vector3(0,2,-3):new THREE.Vector3(p[0],2.7,p[2]);const a=1-Math.exp(-d*3);if(stage==="hall" && camera.position.z > 65){camera.position.copy(goal);target.current.copy(look)}else if(outside && camera.position.z < 65){camera.position.copy(goal);target.current.copy(look)}else if(stage==="gallery" && camera.position.z > -22){camera.position.copy(goal);target.current.copy(look)}else if(stage==="hall" && camera.position.z < -22){camera.position.copy(goal);target.current.copy(look)}else{camera.position.lerp(goal,a);target.current.lerp(look,a)}camera.lookAt(target.current)});return null}
function Scene({selected,select,stage,onArtifact}){return <><color attach="background" args={[stage==='exterior'||stage==='arrival'?'#a7bac8':'#060b14']}/><fog attach="fog" args={stage==='exterior'||stage==='arrival'?['#a7bac8',65,150]:['#060b14',24,46]}/>{(stage==='exterior'||stage==='arrival')&&<Exterior/>}<ambientLight intensity={1.1}/><directionalLight position={[4,10,7]} intensity={2} color="#8fcaff"/><pointLight position={[0,5,0]} intensity={65} color="#40baff"/><mesh position={[0,-.23,0]}><cylinderGeometry args={[15,15,.45,64]}/><meshStandardMaterial color="#172535" metalness={.48} roughness={.48}/></mesh><mesh position={[0,4,0]}><cylinderGeometry args={[15,15,8,64,1,true]}/><meshStandardMaterial color="#101e2e" side={THREE.BackSide} roughness={.85}/></mesh><mesh position={[0,8,0]}><cylinderGeometry args={[15,15,.2,64]}/><meshStandardMaterial color="#152333"/></mesh>{[5,8,12,14].map(r=><Ring key={r} radius={r} y={.015} color="#25516e"/>)}<Ring radius={12.8} y={7.8} thick={.07}/><Ring radius={7} y={7.7} thick={.06}/>{Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;return <group key={i} position={[Math.sin(a)*14.4,4,Math.cos(a)*14.4]} rotation={[0,a,0]}><mesh><boxGeometry args={[.32,8,.5]}/><meshStandardMaterial color="#263c50"/></mesh><mesh position={[0,0,-.3]}><boxGeometry args={[.045,6.8,.025]}/><meshBasicMaterial color="#2c83ae"/></mesh></group>})}<Architecture selected={selected}/><Artifacts select={select}/><Core/>{rooms.map((r,i)=><Portal key={r.tag} room={r} i={i} select={select} active={selected===i}/>)}{stage==='gallery'&&selected!==null&&<Gallery room={rooms[selected]} index={selected} onArtifact={onArtifact}/>}<Camera selected={selected} stage={stage}/></>}

function LegacyApp(){
 const [selected,setSelected]=useState(null),[stage,setStage]=useState('exterior'),[chapter,setChapter]=useState(3),[mode,setMode]=useState('all'),[guide,setGuide]=useState(false),[visited,setVisited]=useState([]),[flat,setFlat]=useState(false),[artifact,setArtifact]=useState(null),[flash,setFlash]=useState(false),[showInfo,setShowInfo]=useState(true)
 const timer=useRef(null)
 const reduced=useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const select=useCallback(i=>{clearTimeout(timer.current);setSelected(i);setChapter(3);setArtifact(null);setMode('all');setShowInfo(true);setVisited(v=>v.includes(i)?v:[...v,i]);if(flat||reduced.current){setStage('gallery');setFlash(false);return}setStage('approach');setFlash(false);timer.current=setTimeout(()=>{setFlash(true);timer.current=setTimeout(()=>{setStage('gallery');timer.current=setTimeout(()=>setFlash(false),350)},350)},900)},[flat])
 const home=()=>{clearTimeout(timer.current);setFlash(false);setSelected(null);setStage('hall');setChapter(3);setGuide(false);setArtifact(null);setShowInfo(true)}
 const replay=()=>{home();setChapter(0)};const outside=stage==='exterior'||stage==='arrival';const enter=()=>{clearTimeout(timer.current);if(flat||reduced.current){home();return}setStage('arrival');timer.current=setTimeout(()=>{setFlash(true);timer.current=setTimeout(()=>{home()},350)},1900)};const exterior=()=>{home();setStage('exterior')}
 useEffect(()=>()=>clearTimeout(timer.current),[])
 useEffect(()=>{if(!guide||stage!=='gallery')return;const t=setTimeout(()=>{if(selected===4){setGuide(false);setChapter(4)}else select(selected+1)},12000);return()=>clearTimeout(t)},[guide,stage,selected,select])
 useEffect(()=>{const fn=e=>{if(e.key==='Escape'){if(artifact!==null)setArtifact(null);else home()}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[artifact])
 const room=selected===null?null:rooms[selected]
 const stories=[['2026 / THE ANOMALY','A message from tomorrow.','An unexplained AI response opens a window into the year 2046. You have only moments to discover what humanity has achieved.','Activate transmission'],['TEMPORAL LINK / 2046','Cross the horizon.','Beyond the crises of our century, people found new ways to heal, learn, explore and protect our planet.','Enter the future'],['2046 / THE ARCHIVE','Remember the future.','Explore forty years of human achievements. Preserve the discoveries before the connection fades.','Enter the museum']]
 return <main className={'museum '+(stage==='gallery'?'in-gallery':'')+(flat?' flat':'')+(outside?' exterior':'')}>
 <div className="scene">{!flat&&<Canvas dpr={[1,1.5]} camera={{position:[0,4.8,13.2],fov:57}}><Scene selected={selected} select={select} stage={stage} onArtifact={setArtifact}/></Canvas>}</div>
 <header><div className="wordmark"><img className="memento-logo" src={import.meta.env.BASE_URL+"brand/memento.png"} alt="MEMENTO"/><small>MUSEUM OF HUMAN ACHIEVEMENTS</small></div><div className="header-actions"><button onClick={exterior}>Outside</button><button onClick={home}>Grand hall</button><button onClick={replay}>Story</button><button onClick={()=>setFlat(v=>!v)}>{flat?'3D view':'Accessible view'}</button></div></header>
 {chapter<3?<section className="story"><div className="eyebrow">{stories[chapter][0]}</div><div className="story-orbit"><span/><span/><span/></div><h1>{stories[chapter][1]}</h1><p>{stories[chapter][2]}</p><div className="story-controls"><button className="primary" onClick={()=>setChapter(c=>c+1)}>{stories[chapter][3]} →</button><button onClick={()=>setChapter(3)}>Skip intro</button></div><div className="steps">{[0,1,2].map(i=><i key={i} className={i===chapter?'current':''}/>)}</div></section>:chapter===4?<section className="story"><div className="eyebrow">2026 / THE LEGACY</div><h1>Tomorrow starts today.</h1><p>You explored {visited.length} of five domains. The future is not guaranteed: it is shaped by the choices we make together.</p><button className="primary" onClick={home}>Return to the archive</button></section>:<>
 {outside?<section className="arrival-caption"><div className="eyebrow">THE ARCHIVE / 2046</div><h1>A future worth remembering.</h1><p>Explore the museum of human achievements.</p><button className="primary" onClick={enter} disabled={stage==='arrival'}>{stage==='arrival'?'Entering...':'Enter museum →'}</button></section>:stage==='hall'?<section className="hall-caption"><div className="eyebrow">01 / GRAND HALL</div><h1>Humanity in motion.</h1><p>Choose a portal to explore.</p><button className="primary" onClick={()=>{setGuide(true);select(0)}}>Guided tour →</button></section>:room&&<section className={'info '+(!showInfo?'collapsed':'')} aria-live="polite"><div className="panel-top"><button className="back" onClick={home}>← Hall</button><button onClick={()=>setShowInfo(v=>!v)}>{showInfo?'Hide details':'Show details'}</button></div><div className="eyebrow" style={{color:room.color}}>{room.tag} / 0{selected+1}</div><h1>{room.name}</h1>{showInfo&&<><div className="filters">{['all','Historical','Future fiction'].map(f=><button key={f} className={mode===f?'active':''} onClick={()=>setMode(f)}>{f==='all'?'All':f}</button>)}</div>{room.items.map((x,i)=>(mode==='all'||x[2]===mode)&&<article key={x[0]}><div className="artifact-meta"><b>{x[0]}</b><span>{x[2]}</span></div><h2>{x[1]}</h2><p>{x[3]}</p><button className="detail" onClick={()=>setArtifact(i)}>Inspect exhibit →</button></article>)}</>}</section>}
 <aside className="status" hidden={outside}><span className="dot"/> ARCHIVE ONLINE <small>{visited.length} / 5 rooms visited</small>{guide&&<button onClick={()=>setGuide(false)}>Stop tour</button>}</aside>
 <footer hidden={outside}><div className="timeline"><span>2006</span><i/><span>2026</span><i className="future"/><span>2046</span></div><nav aria-label="Exhibitions">{rooms.map((r,i)=><button key={r.tag} className={selected===i?'chosen':''} style={{'--accent':r.color}} onClick={()=>{setGuide(false);select(i)}}><small>0{i+1}</small>{r.tag}<span>↗</span></button>)}</nav><div className="footnote">HISTORICAL ARCHIVE / SPECULATIVE FUTURES <button onClick={()=>{setGuide(false);setChapter(4)}}>Return to 2026 →</button></div></footer></>}
 {flash&&<div className="flash" aria-hidden="true"><span>TRANSFERRING TO EXHIBITION</span></div>}
 {artifact!==null&&room&&<div className="modal-bg" onClick={()=>setArtifact(null)}><section className="artifact-modal" role="dialog" aria-modal="true" aria-label={room.items[artifact][1]} onClick={e=>e.stopPropagation()}><button className="close" autoFocus onClick={()=>setArtifact(null)}>Close ×</button><div className="eyebrow" style={{color:room.color}}>{room.items[artifact][0]} / {room.items[artifact][2]}</div><h1>{room.items[artifact][1]}</h1><p>{room.items[artifact][3]}</p><p>{artifact===1?'Speculative exhibit: an imagined possibility, not an established fact.':'Historical exhibit: the model is a symbolic illustration.'}</p></section></div>}
 </main>
}

function ExhibitDialog({ item, close, exhibit, reduced }) {
 const dialog = useRef(null)
 useEffect(() => {
   const element = dialog.current
   const trigger = document.activeElement
   element.showModal()
   return () => {
     element.close()
     if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
   }
 }, [])

 return <dialog ref={dialog} className="artifact-modal fps-dialog" aria-labelledby="exhibit-title"
   onCancel={event => { event.preventDefault(); close() }}
   onClick={event => { if (event.target === event.currentTarget) close() }}>
   <div className="fps-dialog-content">
     <button className="close" onClick={close}>Close ×</button>
     <div className="eyebrow">{item[0]} / {item[2]}</div>
     <h1 id="exhibit-title">{item[1]}</h1><ArtifactViewer i={exhibit.i} j={exhibit.j} color={rooms[exhibit.i].color} reduced={reduced}/>
     <p>{item[3]}</p>
     <p>{item[2] === 'Historical' ? 'The 3D model is a symbolic illustration.' : 'This exhibit imagines a possible future.'}</p>
   </div>
 </dialog>
}

export default function App() {
 const [legacy, setLegacy] = useState(false)
 const [destination, setDestination] = useState(null)
 const [exhibit, setExhibit] = useState(null)
 const [flat, setFlat] = useState(false)
 const [zone, setZone] = useState({ name: 'Temporal Nexus', gallery: -1 })
 const [walkStatus, setWalkStatus] = useState('')
 const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [panel,setPanel]=useState(()=>{try{return localStorage.getItem("memento-welcome-seen")?null:"Welcome"}catch{return "Welcome"}})
 const [npc,setNpc]=useState(null)
 const [station,setStation]=useState(null)
 const [world,setWorld]=useState(-1),[transfer,setTransfer]=useState(null)
 const transferTimer=useRef(null)
 useEffect(()=>()=>clearTimeout(transferTimer.current),[])
 function enterWorld(i){if(transfer!==null||i===world)return;setNpc(null);setStation(null);setPanel(null);setDestination(null);setWalkStatus('');setTransfer(i);transferTimer.current=setTimeout(()=>{setWorld(i);setPosition(i<0?entrance:galleryStops[i]);setZone({name:i<0?'Temporal Nexus':rooms[i].name,gallery:i});if(i>=0)setProgress(p=>({...p,visited:addUnique(p.visited,i)}));setTransfer(null)},reduceMotion?180:1450)}
 const [progress,setProgress]=useState(loadProgress)
 const [position,setPosition]=useState(entrance)
 const [quality,setQuality]=useState(()=>{try{return localStorage.getItem('horizon-quality')||'Medium'}catch{return 'Medium'}})
 const [sound,setSound]=useState(false)
 const collect=useCallback(i=>setProgress(p=>({...p,fragments:addUnique(p.fragments,i)})),[])
 const openSecret=useCallback(()=>setPanel('Secret archive'),[])
 useEffect(()=>{try{localStorage.setItem('horizon-progress-v1',JSON.stringify(progress))}catch{}},[progress])
 useEffect(()=>{try{localStorage.setItem('horizon-quality',quality)}catch{}},[quality])
 const motionOverride = useRef(false)
 const close = useCallback(() => setExhibit(null), [])
 const inspect = (i, j) => {setExhibit({ i, j });setProgress(p=>({...p,visited:addUnique(p.visited,i),seen:addUnique(p.seen,i+":"+j),fragments:addUnique(p.fragments,i)}))}
 const onLocation = useCallback((name, gallery) => {setZone({ name, gallery });if(gallery>=0)setProgress(p=>p.visited.includes(gallery)?p:{...p,visited:addUnique(p.visited,gallery)})}, [])

 useEffect(() => {
   const query = window.matchMedia('(prefers-reduced-motion: reduce)')
   const update = event => { if (!motionOverride.current) setReduceMotion(event.matches) }
   query.addEventListener('change', update)
   return () => query.removeEventListener('change', update)
 }, [])

 function resetVisit() {
   setNpc(null)
   setStation(null)
   setWorld(-1);setPosition(entrance);setTransfer(null);clearTimeout(transferTimer.current)
   close()
   setDestination(null)
   setWalkStatus('')
   setZone({ name: 'Entrance', gallery: -1 })
 }
 function go(target) {
   const i=galleryStops.findIndex(p=>p.x===target.x&&p.z===target.z);if(i>=0&&i!==world){enterWorld(i);return}if(world>=0&&((target.x===entrance.x&&target.z===entrance.z)||(target.x===0&&target.z===10))){enterWorld(-1);return}setDestination({ ...target })
 }
 function visitStation(number) {
   const target = stationTarget(world, number)
   const position = localPoint(world, target.x, target.r)
   const station = stationSets[world][number]
   const exhibit = localPoint(world, station.x, station.r)
   const facing = Math.atan2(position.x - exhibit.x, position.z - exhibit.z)
   go({ ...position, facing })
 }
 function toggleCatalog() {
   resetVisit()
   setFlat(value => !value)
 }

 if (legacy) return <><LegacyApp/><button className="switch-fps" onClick={() => setLegacy(false)}>FPS museum</button></>

 const item = exhibit ? rooms[exhibit.i].items[exhibit.j] : null
 const nearby = rooms[zone.gallery]

 return <main className={`museum fps-museum${flat ? ' catalog-view' : ''}`}>
   {!flat && <div className="scene"><FPSMuseum world={world} active={npc} inspectStation={setStation} spawn={world<0?entrance:galleryStops[world]} enter={enterWorld} talk={setNpc} destination={destination} paused={Boolean(item||panel||station!==null||npc!==null||transfer!==null)} quality={quality} onPosition={setPosition} fragments={progress.fragments} collect={collect} unlocked={unlock(progress)} openSecret={openSecret}
     reducedMotion={reduceMotion} onLocation={onLocation} onWalkStatus={setWalkStatus}/></div>}
   <header>
     <div className="wordmark"><img className="memento-logo" src={import.meta.env.BASE_URL+"brand/memento.png"} alt="MEMENTO"/><small>MUSEUM OF HUMAN ACHIEVEMENTS</small></div>
     <div className="header-actions">{["Welcome","Passport","Memories","Timeline","Guide","Settings"].map(p=><button key={p} onClick={()=>setPanel(p)}>{p}</button>)}</div></header>

   <Ambient enabled={sound&&!legacy} zone={zone.gallery}/>{!flat&&<Minimap position={position} go={go} visited={progress.visited} unlocked={unlock(progress)} world={world} visitStation={visitStation}/>}
   {flat ? <section className="flat-catalog" aria-label="Exhibit catalog" tabIndex={0}>
     <h1>Exhibit catalog</h1>
     {rooms.map((room, i) => <article key={room.tag}>
       <h2>{room.name}</h2>
       {room.items.map(([year, title, category], j) => <button key={title} onClick={() => inspect(i, j)}>
         {year} · {title}<small>{category}</small>
       </button>)}
     </article>)}
   </section> : <>
     <aside className="fps-help">
       <strong>{zone.name}</strong>
       <span>Click or tap the floor to walk · Drag to look · WASD / ZQSD / arrows / Shift to run</span>
       <div className="fps-walk-status" role="status">{walkStatus}</div>
     </aside>
     {world>=0&&<aside className="lab-directory"><details><summary>{departmentNames[world]} / 10 stations</summary>{stationSets[world].map((z,i)=><button key={z.name} onClick={()=>visitStation(i)}>{String(i+1).padStart(2,"0")} {z.name}</button>)}{npcSets[world].map((n,i)=><button key={n.name} onClick={()=>setNpc(i)}>Talk to {n.name}</button>)}</details></aside>}{nearby && <section className="nearby-exhibits" aria-label={`${nearby.name} exhibits`}>
       <button onClick={()=>setPanel("Quiz")}>Gallery quiz</button>{nearby.items.map(([, title, category], j) =>
         <button key={title} onClick={() => inspect(zone.gallery, j)}>{title}<small>{category}</small></button>)}
     </section>}
     <footer>
       <div className="fps-footer-tools">{world>=0&&<button onClick={()=>enterWorld(-1)}>Return to Nexus</button>}<button onClick={()=>setPanel("Guide")}>Guided tour</button>{unlock(progress)&&<button onClick={()=>setPanel("Secret archive")}>Memory vault</button>}</div><nav aria-label="Exhibitions">{rooms.map((room, i) => <button key={room.tag}
         className={zone.gallery === i ? 'chosen' : ''}
         style={{ '--accent': room.color }} onClick={() => go(galleryStops[i])}>{room.tag}</button>)}</nav>
     </footer>
   </>}
   {station!==null&&<StationDialog world={world} number={station} close={()=>setStation(null)}/>}
   {npc!==null&&<LabNPCDialog key={world+":"+npc} world={world} id={npc} close={()=>setNpc(null)} travel={visitStation}/>}<TemporalTransition target={transfer} reduced={reduceMotion}/>{item && <ExhibitDialog item={item} close={close} exhibit={exhibit} reduced={reduceMotion}/>}
   <VisitorTools panel={panel} openPanel={setPanel} close={()=>{if(panel==="Welcome"){try{localStorage.setItem("memento-welcome-seen","1")}catch{/* storage unavailable */}}setPanel(null)}} progress={progress} go={go} inspect={inspect} answer={(i,j)=>setProgress(p=>({...p,answers:{...p.answers,[i]:j}}))} quality={quality} setQuality={setQuality} sound={sound} setSound={setSound} flat={flat} zone={zone.gallery} reduceMotion={reduceMotion} toggleMotion={()=>{motionOverride.current=true;setReduceMotion(v=>!v)}} toggleCatalog={()=>{setPanel(null);toggleCatalog()}} legacyAction={()=>{setPanel(null);resetVisit();setLegacy(true)}}/>
 </main>
}
