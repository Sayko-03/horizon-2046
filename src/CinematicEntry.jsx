import { lazy, Suspense, useCallback, useState } from 'react'
import CinematicIntro from './CinematicIntro'

const Museum = lazy(() => import('./App'))
const sources = import.meta.glob('./assets/memento-intro.mp4', {
  eager: true, query: '?url', import: 'default',
})
const video = sources['./assets/memento-intro.mp4']

function firstVisit() {
  try {
    return !localStorage.getItem('memento-intro-seen') && !localStorage.getItem('memento-welcome-seen')
  } catch {
    return true
  }
}

export default function CinematicEntry() {
  const [opening, setOpening] = useState(() => video && firstVisit() ? 'video' : null)
  const [showWelcome, setShowWelcome] = useState(false)
  const finish = useCallback(() => {
    try { localStorage.setItem('memento-intro-seen', '1') } catch { /* Storage unavailable. */ }
    setShowWelcome(true)
    setOpening(null)
  }, [])

  if (opening) return <CinematicIntro src={opening === 'video' ? video : null} onFinish={finish}/>

  return <Suspense fallback={<main className="cinematic-arrival"><p role="status">Opening the museum…</p></main>}>
    <div className={showWelcome ? 'cinematic-handoff' : undefined}>
      <Museum forceWelcome={showWelcome} introAvailable={Boolean(video)}
        replayIntro={() => setOpening(video ? 'video' : 'story')} readIntroduction={() => setOpening('story')}/>
    </div>
  </Suspense>
}
