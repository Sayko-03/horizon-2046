import { useEffect, useRef } from 'react'
import { stationSets, departmentNames } from './stationData'
import { stationExhibits } from './stationExhibits'

export default function StationDialog({ world, number, close }) {
  const ref = useRef()
  const { name } = stationSets[world][number]
  const [, description] = stationExhibits[world][number - 1]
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
    <p>{description}</p>
  </dialog>
}
