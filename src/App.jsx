import { memoriesAtStation } from './narrativeMemories'
import StationDialog from './StationDialog'
import LabNPCDialog from './LabNPCDialog'
import {stationSets,npcSets,stationTarget} from './stationData'
import {localPoint} from './museumLayout'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import FPSMuseum from './FPSMuseum'
import TemporalTransition from './TemporalTransition'
import VisitorTools, {Minimap, ArtifactViewer, Ambient} from './VisitorTools'
import {loadProgress, addUnique, unlock} from './visitorProgress'
import { rooms } from './exhibits'
import { entrance, galleryStops, vaultPosition } from './museumLayout'


const LegacyApp = lazy(() => import('./LegacyApp'))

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

export default function App({ forceWelcome, introAvailable, replayIntro, readIntroduction }) {
 const [legacy, setLegacy] = useState(false)
 const [destination, setDestination] = useState(null)
 const [exhibit, setExhibit] = useState(null)
 const [flat, setFlat] = useState(false)
 const [zone, setZone] = useState({ name: 'Temporal Nexus', gallery: -1 })
 const [walkStatus, setWalkStatus] = useState('')
 const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [panel,setPanel]=useState(()=>{try{return !forceWelcome && localStorage.getItem("memento-welcome-seen")?null:"Welcome"}catch{return "Welcome"}})
 const [npc,setNpc]=useState(null)
 const [station,setStation]=useState(null)
 const inspectStation = number => openStation(world, number)
 const [world,setWorld]=useState(-1),[transfer,setTransfer]=useState(null)
 const transferTimer=useRef(null)
 useEffect(()=>()=>clearTimeout(transferTimer.current),[])
 function enterWorld(i, arrivalTarget = null) {
   if (transfer !== null || i === world) return
   setNpc(null)
   setStation(null)
   setPanel(null)
   setDestination(null)
   setWalkStatus('')
   setTransfer(i)
   transferTimer.current = setTimeout(() => {
     setWorld(i)
     setPosition(i < 0 ? entrance : galleryStops[i])
     setZone({ name: i < 0 ? 'Temporal Nexus' : rooms[i].name, gallery: i })
     if (i >= 0) setProgress(p => ({ ...p, visited: addUnique(p.visited, i) }))
     setTransfer(null)
     if (arrivalTarget) setDestination({ ...arrivalTarget })
   }, reduceMotion ? 180 : 1450)
 }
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
   const i = galleryStops.findIndex(p => p.x === target.x && p.z === target.z)
   if (i >= 0 && i !== world) {
     enterWorld(i)
   } else if (world >= 0 && (target === entrance || target === vaultPosition)) {
     enterWorld(-1, target === vaultPosition ? target : null)
   } else {
     setDestination({ ...target })
   }
 }
 function visitStation(number, department = world) {
   const target = stationTarget(department, number)
   const position = localPoint(department, target.x, target.r)
   const stop = stationSets[department][number]
   const exhibit = localPoint(department, stop.x, stop.r)
   const facing = Math.atan2(position.x - exhibit.x, position.z - exhibit.z)
   const destination = { ...position, facing }
   if (department !== world) enterWorld(department, destination)
   else go(destination)
 }
 function openStation(department, number) {
   setStation({ world: department, number })
   const discoveries = memoriesAtStation(department, number)
   if (discoveries.length) setProgress(current => ({
     ...current,
     narrative: discoveries.reduce((found, memory) => addUnique(found, memory.id), current.narrative),
   }))
 }
 function closePanel() {
   if (panel === 'Welcome') {
     try { localStorage.setItem('memento-welcome-seen', '1') } catch { /* Storage unavailable. */ }
   }
   setPanel(null)
 }
 function toggleCatalog() {
   resetVisit()
   setFlat(value => !value)
 }

 if (legacy) return <><Suspense fallback={<p role="status">Loading previous experience…</p>}><LegacyApp/></Suspense><button className="switch-fps" onClick={() => setLegacy(false)}>FPS museum</button></>

 const item = exhibit ? rooms[exhibit.i].items[exhibit.j] : null
 const nearby = rooms[zone.gallery]

 return <main className={`museum fps-museum${flat ? ' catalog-view' : ''}`}>
   {!flat && <div className="scene"><FPSMuseum world={world} active={npc} inspectStation={inspectStation} spawn={world<0?entrance:galleryStops[world]} enter={enterWorld} talk={setNpc} destination={destination} paused={Boolean(item||panel||station!==null||npc!==null||transfer!==null)} quality={quality} onPosition={setPosition} fragments={progress.fragments} collect={collect} unlocked={unlock(progress)} openSecret={openSecret}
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
       <details className="catalog-stations"><summary>Department stations</summary>
         {stationSets[i].map((stop, number) => <button key={stop.name} onClick={() => openStation(i, number)}>{stop.name}</button>)}
       </details>
     </article>)}
   </section> : <>
     <aside className="fps-help">
       <strong>{zone.name}</strong>
       <span>Click or tap the floor to walk · Drag to look · WASD / ZQSD / arrows / Shift to run</span>
       <div className="fps-walk-status" role="status">{walkStatus}</div>
     </aside>
     {world >= 0 && <aside className="lab-directory">
       <details key={world}><summary>Stations and guide</summary>
         {stationSets[world].map((stop, number) => <div className="station-row" key={stop.name}>
           <button onClick={() => inspectStation(number)}>{String(number + 1).padStart(2, '0')} {stop.name}</button>
           <button className="walk-to" aria-label={'Walk to ' + stop.name} onClick={event => {
             event.currentTarget.closest('details').open = false
             visitStation(number)
           }}>Walk</button>
         </div>)}
         <button onClick={() => setNpc(0)}>Talk to {npcSets[world][0].name}</button>
       </details>
     </aside>}
     {nearby && <section className="nearby-exhibits" aria-label={`${nearby.name} exhibits`}>
       <details key={world}><summary>Collection and quiz</summary>
         <button onClick={() => setPanel('Quiz')}>Gallery quiz</button>
         {nearby.items.map(([, title, category], j) =>
           <button key={title} onClick={() => inspect(zone.gallery, j)}>{title}<small>{category}</small></button>)}
       </details>
     </section>}
     <footer>
       <div className="fps-footer-tools">{world>=0&&<button onClick={()=>enterWorld(-1)}>Return to Nexus</button>}<button onClick={()=>setPanel("Guide")}>Guided tour</button>{unlock(progress)&&<button onClick={()=>setPanel("Secret archive")}>Memory vault</button>}</div><nav aria-label="Exhibitions">{rooms.map((room, i) => <button key={room.tag}
         className={zone.gallery === i ? 'chosen' : ''}
         style={{ '--accent': room.color }} onClick={() => go(galleryStops[i])}>{room.tag}</button>)}</nav>
     </footer>
   </>}
   {station!==null&&<StationDialog key={station.world + ':' + station.number} world={station.world} number={station.number}
     close={()=>setStation(null)} openStation={openStation} walk={flat ? null : () => {
       setStation(null)
       visitStation(station.number, station.world)
     }}/>}
   {npc!==null&&<LabNPCDialog key={world+":"+npc} world={world} id={npc} close={()=>setNpc(null)} travel={visitStation}/>}<TemporalTransition target={transfer} reduced={reduceMotion}/>{item && <ExhibitDialog item={item} close={close} exhibit={exhibit} reduced={reduceMotion}/>}
   <VisitorTools introAvailable={introAvailable} replayIntro={replayIntro} readIntroduction={readIntroduction} openStation={openStation} panel={panel} openPanel={setPanel} close={closePanel} progress={progress} go={go} inspect={inspect} answer={(i,j)=>setProgress(p=>({...p,answers:{...p.answers,[i]:j}}))} quality={quality} setQuality={setQuality} sound={sound} setSound={setSound} flat={flat} zone={zone.gallery} reduceMotion={reduceMotion} toggleMotion={()=>{motionOverride.current=true;setReduceMotion(v=>!v)}} toggleCatalog={()=>{closePanel();toggleCatalog()}} legacyAction={()=>{setPanel(null);resetVisit();setLegacy(true)}}/>
 </main>
}
