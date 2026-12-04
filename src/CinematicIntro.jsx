import { useEffect, useRef, useState } from 'react'
import { narrativeMemories } from './narrativeMemories'
import './CinematicIntro.css'

export default function CinematicIntro({ src, onFinish }) {
  const player = useRef(null)
  const heading = useRef(null)
  const [reading, setReading] = useState(!src)
  const [waitingForPlay, setWaitingForPlay] = useState(false)
  const [error, setError] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => { heading.current.focus() }, [reading])

  useEffect(() => {
    function skip(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onFinish()
      }
    }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onFinish])

  useEffect(() => {
    if (reading || !src) return
    const video = player.current
    let current = true
    async function start() {
      try {
        await video.play()
      } catch (failure) {
        if (!current) return
        if (failure.name === 'NotAllowedError') {
          video.muted = true
          try {
            await video.play()
            return
          } catch { /* A click may be required even for muted playback. */ }
        }
        if (current) setWaitingForPlay(true)
      }
    }
    start()
    return () => { current = false }
  }, [reading, src])

  function manualPlay() {
    player.current.play().catch(() => setWaitingForPlay(true))
  }

  return <main className={`cinematic-intro${reading ? ' reading' : ''}`} aria-labelledby="cinematic-title">
    <header className="cinematic-bar">
      <h1 id="cinematic-title" tabIndex={-1} ref={heading}>MEMENTO <span>2026–2046</span></h1>
      <button onClick={onFinish}>{reading || error ? 'Continue to Welcome' : 'Skip intro'}</button>
    </header>
    {reading ? <article className="cinematic-story">
      <h2>Remember tomorrow</h2>
      <p>In 2026, a mysterious AI sends you to 2046. You see an imagined future shaped by choices about technology, health, learning and the environment. On returning to 2026, your memories begin to fade. Explore the museum to recover the ideas you brought back.</p>
      <p>The film begins at a computer in Tunisia before Nuit de l’Info. The temporal link opens onto a city of planted towers and wind turbines, then breaks as the memories are being saved. Back at the computer in 2026, the event starts and the film asks viewers to help build the future.</p>
      <p>Record heat, flooding, water shortages, disinformation and digital divides shape the story. The eight memories below explore fictional responses built on real ideas.</p>
      <ol>{narrativeMemories.map(memory => <li key={memory.id}><h3>{memory.name}</h3><p>{memory.summary}</p></li>)}</ol>
      <button onClick={onFinish}>Continue to Welcome</button>
    </article> : <>
      <div className="cinematic-screen">
        {!error && <video ref={player} src={src} preload="auto" controls playsInline aria-label="MEMENTO cinematic introduction"
          onEnded={onFinish} onPlaying={() => setWaitingForPlay(false)}
          onVolumeChange={event => setMuted(event.currentTarget.muted)}
          onError={() => setError(true)}>
          <track kind="captions" src={import.meta.env.BASE_URL + 'brand/memento-narration-en.vtt'} srcLang="en" label="English · narration"/>
          <track kind="subtitles" src={import.meta.env.BASE_URL + 'brand/memento-intro-en.vtt'} srcLang="en" label="English · on-screen story"/>
        </video>}
        {error ? <div className="cinematic-message" role="status">
          <p>The introduction video could not load.</p>
        </div> : waitingForPlay && <div className="cinematic-message">
          <button onClick={manualPlay}>Play intro</button>
        </div>}
      </div>
      <footer className="cinematic-bar">
        <button onClick={() => setReading(true)}>Read the story</button>
        {!error && <button onClick={() => { player.current.muted = !player.current.muted }}>
          {muted ? 'Unmute' : 'Mute'}
        </button>}
      </footer>
    </>}
  </main>
}
