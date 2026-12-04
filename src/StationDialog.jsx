import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { departmentNames } from './stationData'
import { memoriesAtStation } from './narrativeMemories'
import { stationRecords } from './stationRecords'

const StationPreview = lazy(() => import('./StationPreview'))

export default function StationDialog({ world, number, close, walk, openStation }) {
  const ref = useRef()
  const [preview, setPreview] = useState(false)
  const { name, label, description, details, model } = stationRecords[world][number]
  const connections = memoriesAtStation(world, number)
  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])
  return <dialog ref={ref} className="visitor-dialog lab-dialog" aria-labelledby="station-title"
    onCancel={event => { event.preventDefault(); close() }}>
    <button className="close" onClick={close}>Close</button>
    <div className="eyebrow">{departmentNames[world]} / Station {number + 1}</div>
    <h1 id="station-title">{name}</h1>
    <p className="station-category">{label}</p>
    <p>{description}</p>
    {walk && <button onClick={walk}>Walk to this station</button>}
    {model && <button aria-expanded={preview} onClick={() => setPreview(value => !value)}>
      {preview ? 'Hide model' : 'Inspect 3D model'}
    </button>}
    {preview && <Suspense fallback={<p role="status">Loading model…</p>}>
      <StationPreview world={world} model={model}/>
    </Suspense>}
    {details && <section className="station-context"><h2>Why it matters</h2><p>{details}</p></section>}
    {connections.map(memory => <section key={memory.id} className="station-context">
      <h2>{memory.name === name ? "From the introduction" : memory.name}</h2>
      <p>{memory.summary}</p><p>{memory.response}</p>
      <div className="visitor-tabs">{memory.stations.filter(([i, j]) => i !== world || j !== number).map(([i, j]) =>
        <button key={i + ':' + j} onClick={() => openStation(i, j)}>{stationRecords[i][j].name}</button>)}</div>
    </section>)}
  </dialog>
}
