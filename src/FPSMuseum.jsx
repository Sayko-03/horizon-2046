import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import MuseumInterior from './MuseumInterior'
import {MemoryMarkers} from './VisitorTools'
import {memoryPosition} from './museumLayout'
import { localPoint, entrance, eyeHeight, insideWorld, locationName } from './museumLayout'
import { canWalk, findRoute, slide } from './museumNavigation'

const speed = 4.6
const moveKeys = ['w', 'a', 's', 'd', 'z', 'q', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift']
const reaches = (position, target) => Math.hypot(position.x - target.x, position.z - target.z)
const angleDifference = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from))
const initialCamera = { position: [entrance.x, eyeHeight, entrance.z], fov: 66, near: .07, far: 85 }

function World({ destination, paused, reducedMotion, onLocation, onWalkStatus, onPosition, fragments, collect, unlocked, openSecret, world, enter, talk, active, spawn, inspectStation }) {
  const get = useThree(state => state.get)
  const canvas = useThree(state => state.gl.domElement)
  const invalidate = useThree(state => state.invalidate)
  const route = useRef([])
  const marker = useRef()
  const heading = useRef({ yaw: spawn.facing, pitch: 0, facing: null })
  const gesture = useRef(null)
  const suppressClick = useRef(false)
  const keys = useRef(new Set())
  const travelSpeed = useRef(0)
  const mapTime = useRef(0)
  const mappedPosition = useRef(spawn)
  const lastLocation = useRef(world<0?"Temporal Nexus":locationName(spawn))
  const allowed=useCallback(p=>world<0?Math.hypot(p.x,p.z)<15.7:insideWorld(world,p),[world])

  const cancel = useCallback(() => {
    if (route.current.length) onWalkStatus('')
    route.current = []
    travelSpeed.current = 0
    heading.current.facing = null
    if (marker.current) marker.current.visible = false
  }, [onWalkStatus])

  const go = useCallback(target => {
    const path = allowed(target)?findRoute(get().camera.position, target,world):null
    if (!path || path.some(p=>!allowed(p))) {
      if (!route.current.length) onWalkStatus('Choose an open floor position')
      return
    }
    route.current = path
    heading.current.facing = null
    marker.current.position.set(target.x, .036, target.z)
    marker.current.visible = true
    onWalkStatus(`Walking to ${locationName(target)}`)
    invalidate()
  }, [get, onWalkStatus, allowed, world, invalidate])

  useLayoutEffect(() => {
    const { camera } = get()
    camera.position.set(spawn.x, eyeHeight, spawn.z)
    camera.rotation.set(0, spawn.facing, 0, 'YXZ')
    camera.updateMatrixWorld()
  }, [get, spawn])

  useEffect(() => {
    if (destination) go(destination)
  }, [destination, go])

  useEffect(() => {
    if (!paused) return
    cancel()
    keys.current.clear()
    gesture.current = null
  }, [paused, cancel])

  useEffect(() => {
    const down = event => {
      if (paused || event.button !== 0 || !event.isPrimary) return
      gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
      suppressClick.current = false
    }
    const move = event => {
      const drag = gesture.current
      if (drag?.id !== event.pointerId) return
      const dx = event.clientX - drag.x
      const dy = event.clientY - drag.y
      if (!suppressClick.current && Math.hypot(dx, dy) < 5) return
      if (!suppressClick.current) cancel()
      suppressClick.current = true
      heading.current.yaw -= dx * .004
      heading.current.pitch = MathUtils.clamp(heading.current.pitch - dy * .004, -.95, .85)
      drag.x = event.clientX
      drag.y = event.clientY
      invalidate()
    }
    const end = event => {
      if (gesture.current?.id === event.pointerId) gesture.current = null
    }
    const keydown = event => {
      const key = event.key.toLowerCase()
      if (paused || event.altKey || event.ctrlKey || event.metaKey || !moveKeys.includes(key)) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable], dialog')) return
      keys.current.add(key)
      invalidate()
      event.preventDefault()
    }
    const keyup = event => keys.current.delete(event.key.toLowerCase())
    const blur = () => {
      keys.current.clear()
      gesture.current = null
    }
    canvas.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    window.addEventListener('keydown', keydown)
    window.addEventListener('keyup', keyup)
    window.addEventListener('blur', blur)
    return () => {
      canvas.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('keyup', keyup)
      window.removeEventListener('blur', blur)
    }
  }, [canvas, cancel, paused, invalidate])

  useFrame(({ camera }, delta) => {
    if (paused) return
    const dt = Math.min(delta, .2)
    const position = camera.position
    const view = heading.current
    const pressed = keys.current
    const forward = Number(pressed.has('w') || pressed.has('z') || pressed.has('arrowup')) -
      Number(pressed.has('s') || pressed.has('arrowdown'))
    const sideways = Number(pressed.has('d') || pressed.has('arrowright')) -
      Number(pressed.has('a') || pressed.has('q') || pressed.has('arrowleft'))

    if (forward || sideways || route.current.length || view.facing !== null) invalidate()

    if (forward || sideways) {
      if (route.current.length || view.facing !== null) cancel()
      const step = dt * (pressed.has("shift") ? speed*1.65 : speed) / Math.hypot(forward, sideways)
      const sin = Math.sin(view.yaw)
      const cos = Math.cos(view.yaw)
      const next={x:position.x,z:position.z};slide(next, (sideways * cos - forward * sin) * step, (-sideways * sin - forward * cos) * step,world);if(allowed(next)){position.x=next.x;position.z=next.z}
    } else if (route.current.length) {
      const target = route.current[0]
      const distance = reaches(position, target)
      const last = route.current.length === 1
      const goalSpeed = last ? Math.min(speed, Math.sqrt(12 * distance)) : speed
      travelSpeed.current = MathUtils.damp(travelSpeed.current, goalSpeed, 4.8, dt)
      const step = Math.min(distance, travelSpeed.current * dt)
      const ratio = distance ? step / distance : 1
      const next = { x: MathUtils.lerp(position.x, target.x, ratio), z: MathUtils.lerp(position.z, target.z, ratio) }
      if (!allowed(next)||!canWalk(position, next,world)) {
        cancel()
        onWalkStatus('Choose an open floor position')
      } else {
        if (!reducedMotion && distance > .12) {
          view.facing = Math.atan2(position.x - target.x, position.z - target.z)
        }
        position.x = next.x
        position.z = next.z
        if (step === distance) {
          route.current.shift()
          if (last) {
            onWalkStatus('')
            cancel()
            if (!reducedMotion && target.facing !== undefined) view.facing = target.facing
          }
        }
      }
    }

    if (reducedMotion) view.facing = null
    if (view.facing !== null) {
      const change = angleDifference(view.yaw, view.facing)
      view.yaw += change * (1 - Math.exp(-dt * 3.8))
      view.pitch = MathUtils.damp(view.pitch, 0, 4, dt)
      if (!route.current.length && Math.abs(change) < .005 && Math.abs(view.pitch) < .005) view.facing = null
    }
    camera.rotation.set(view.pitch, view.yaw, 0, 'YXZ')
    mapTime.current += dt
    if (mapTime.current > .15 && reaches(position, mappedPosition.current) > .018) {
      mapTime.current = 0
      mappedPosition.current = { x: position.x, z: position.z }
      onPosition(mappedPosition.current)
    }
    const location = world<0?"Temporal Nexus":locationName(position)
    if (location !== lastLocation.current) {
      lastLocation.current = location
      onLocation(location, world)
    }
  })

  const onWalk = event => {
    event.stopPropagation()
    if (!paused && !suppressClick.current) go({ x: event.point.x, z: event.point.z })
  }
  const onInspect = (event, i, j, station) => {
    event.stopPropagation()
    if (paused || suppressClick.current) return
    const position = get().camera.position
    if (insideWorld(i,position) && reaches(position, localPoint(i,station.x,station.r)) < 6) inspectStation(j)
  }

  return <>
    <MuseumInterior onWalk={onWalk} onInspect={onInspect} reducedMotion={reducedMotion} world={world} active={active} talk={id=>{if(!paused&&!suppressClick.current)talk(id)}} enter={i=>{if(!paused&&!suppressClick.current)enter(i)}}/><MemoryMarkers world={world} fragments={fragments} collect={i=>{if(!paused&&!suppressClick.current&&reaches(get().camera.position,memoryPosition(i))<5)collect(i)}} unlocked={unlocked} openSecret={()=>{if(!paused&&reaches(get().camera.position,{x:0,z:10})<4)openSecret()}}/>
    <mesh ref={marker} visible={false} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[.2, .28, 32]}/>
      <meshBasicMaterial color="#9eedff" toneMapped={false}/>
    </mesh>
  </>
}

export default function FPSMuseum(props) {
  return <Canvas frameloop={props.reducedMotion ? 'demand' : 'always'} dpr={props.quality==="Low"? .75 :props.quality==="High"?[1,2]:[1,1.4]} camera={initialCamera} gl={{ powerPreference: 'high-performance' }}>
    <World key={props.world} {...props}/>
  </Canvas>
}
