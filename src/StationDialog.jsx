import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { departmentNames } from './stationData'
import { stationRecords } from './stationRecords'

const StationPreview = lazy(() => import('./StationPreview'))

export default function StationDialog({ world, number, close }) {
  const ref = useRef()
  const [preview, setPreview] = useState(false)
  const { name, label, description, details, model } = stationRecords[world][number]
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
    {details && <section className="station-context"><h2>Why it matters</h2><p>{details}</p></section>}
    {model && <button aria-expanded={preview} onClick={() => setPreview(value => !value)}>
      {preview ? 'Hide model' : 'Inspect 3D model'}
    </button>}
    {preview && <Suspense fallback={<p role="status">Loading model…</p>}>
      <StationPreview world={world} model={model}/>
    </Suspense>}
  </dialog>
}
