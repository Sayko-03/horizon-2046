import { Component, Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { AnimationMixer, Box3, Color, LoopOnce, MathUtils, Vector3 } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { npcPost } from './stationData'
import MuseumSign from './MuseumSign'

const base = import.meta.env.BASE_URL + 'models/'
const uniforms = ['#e9dcd0', '#2b6586', '#e6a94d', '#a33e57']

class ModelBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function Avatar({ human, accent, id, world, reduced, talking }) {
  const { scene, animations } = useGLTF(base + (human ? 'CesiumMan.glb' : 'RobotExpressive.glb'))
  const { object, fit, materials, mixer } = useMemo(() => {
    const object = clone(scene)
    object.updateMatrixWorld(true)
    const bounds = new Box3().setFromObject(object, true)
    const scale = 1.78 / Math.max(bounds.getSize(new Vector3()).y, .01)
    const materials = new Map()
    object.traverse(mesh => {
      if (!mesh.isMesh) return
      // A posed skin can extend beyond the GLB's bind-pose frustum bounds.
      if (mesh.isSkinnedMesh) mesh.frustumCulled = false
      if (!materials.has(mesh.material)) {
        const source = mesh.material
        const material = source.clone()
        if (human) {
          material.map = null
          material.color.set(uniforms[id])
          material.roughness = .64
        } else if (source.name === 'Main') {
          material.color.lerp(new Color(accent), .42)
        }
        materials.set(source, material)
      }
      mesh.material = materials.get(mesh.material)
    })
    return { object, fit: { scale, offset: -bounds.min.y * scale }, materials, mixer: new AnimationMixer(object) }
  }, [scene, human, id, accent])
  const body = useRef()
  const clock = useRef(0)
  const mode = useRef(null)
  const current = useRef(null)
  useEffect(() => () => {
    mixer.stopAllAction()
    mixer.uncacheRoot(object)
    for (const material of materials.values()) material.dispose()
  }, [mixer, object, materials])

  useFrame((_, delta) => {
    const dt = Math.min(delta, .08)
    if (!reduced && !talking) clock.current += dt
    const cycle = (clock.current + id * 1.8) % 11
    const moving = !reduced && !talking && cycle >= 4 && cycle < 8
    const shift = cycle < 4 ? 0 : cycle < 6 ? (cycle - 4) * .24 : cycle < 8 ? (8 - cycle) * .24 : 0
    body.current.position.z = reduced ? 0 : shift
    const heading = moving ? cycle < 6 ? 0 : Math.PI : id % 2 ? -.28 : .28
    body.current.rotation.y = reduced ? heading : MathUtils.damp(body.current.rotation.y, heading, 7, dt)
    body.current.rotation.z = !reduced && human && talking ? .045 * Math.sin(performance.now() * .004) : 0
    body.current.position.y = !reduced && human && !moving ? .009 * Math.sin(performance.now() * .0025) : 0
    const next = reduced ? '' : talking ? 'Wave' : moving ? 'Walking' : 'Idle'
    if (next !== mode.current) {
      if (reduced) mixer.stopAllAction()
      else current.current?.fadeOut(.18)
      const clip = human ? animations[0] : animations.find(clip => clip.name === next)
      current.current = clip ? mixer.clipAction(clip).reset().play() : null
      if (human && current.current && !moving) {
        current.current.time = .18
        current.current.paused = true
        // Bake a neutral walking-cycle pose even when reduced motion stops frame updates.
        mixer.update(0)
      } else {
        current.current?.fadeIn(.18)
      }
      if (!human && next === 'Wave' && current.current) current.current.setLoop(LoopOnce, 1)
      mode.current = next
    }
    if (!reduced) mixer.update(dt)
  })
  return <group ref={body}><group scale={fit.scale} position={[0, fit.offset, 0]}>
    <primitive object={object} dispose={null}/>
  </group>{human && world === 3 && <mesh position={[0, 1.63, 0]}>
    <sphereGeometry args={[.163, 20, 14]}/>
    <meshPhysicalMaterial color="#b5ddf2" metalness={.5} roughness={.18} transparent opacity={.64}/>
  </mesh>}</group>
}

function StandIn({ accent }) {
  return <group>
    <mesh position={[0, .84, 0]}><capsuleGeometry args={[.26, .7, 5, 12]}/><meshStandardMaterial color={accent}/></mesh>
    <mesh position={[0, 1.5, 0]}><sphereGeometry args={[.22, 16, 12]}/><meshStandardMaterial color="#edf4ee"/></mesh>
  </group>
}

export default function StationNPC({ npc, id, world, reduced, talk, accent, active }) {
  const post = npcPost(npc)
  const human = id !== 1 && !(world === 0 && id === 2)
  const fallback = <StandIn accent={accent}/>
  return <group position={[post.x, 0, -post.r]} onClick={event => { event.stopPropagation(); talk(id) }}>
    <group>
      <mesh position={[0, .9, 0]}>
        <boxGeometry args={[1.2, 1.9, 1.45]}/>
        <meshBasicMaterial colorWrite={false} depthWrite={false}/>
      </mesh>
      <ModelBoundary fallback={fallback}><Suspense fallback={fallback}>
        <Avatar human={human} world={world} accent={accent} id={id} reduced={reduced} talking={active === id}/>
      </Suspense></ModelBoundary>
      <MuseumSign at={[0, 2.16, .31]} width={1.58} lines={[npc.name, npc.role]} accent={accent}/>
    </group>
  </group>
}
