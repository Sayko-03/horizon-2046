import { Component, Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { AnimationMixer, Box3, BufferAttribute, Color, LoopOnce, MathUtils, Quaternion, Vector3 } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { npcPost } from './stationData'
import MuseumSign from './MuseumSign'

const base = import.meta.env.BASE_URL + 'models/'
const axis = new Vector3(0, 0, 1)

class ModelBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function recolor(mesh, npc) {
  const geometry = mesh.geometry.clone()
  const positions = geometry.attributes.position
  const colors = new Float32Array(positions.count * 3)
  const uniform = new Color(npc.uniform)
  const trim = new Color(npc.trim)
  const badge = new Color(npc.badge)
  const boots = new Color('#283747')
  const skin = new Color(npc.name === 'Amara' ? '#845943' : '#c98e70')
  for (let index = 0; index < positions.count; index++) {
    const z = positions.getZ(index)
    const side = Math.abs(positions.getY(index))
    let color = uniform
    if (z < .20) color = boots
    else if (z > 1.32) color = npc.name === 'Commander Vega' ? trim : skin
    else if (side > .48) color = trim
    else if (z > 1.12 && side > .23) color = trim
    else if (z > 1.03 && z < 1.13 && side > .07 && side < .22) color = badge
    color.toArray(colors, index * 3)
  }
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  mesh.geometry = geometry
  return geometry
}

function Avatar({ npc, reduced, talking, world }) {
  const android = npc.rig === 'android'
  const { scene, animations } = useGLTF(base + (android ? 'RobotExpressive.glb' : 'CesiumMan.glb'))
  const asset = useMemo(() => {
    const object = clone(scene)
    const mixer = new AnimationMixer(object)
    if (!android) {
      const pose = mixer.clipAction(animations[0]).play()
      pose.time = .02
      pose.paused = true
      mixer.update(0)
    }
    object.updateMatrixWorld(true)
    const bounds = new Box3().setFromObject(object, true)
    const scale = (android ? 1.67 : 1.78) / Math.max(bounds.max.y - bounds.min.y, .01)
    const materials = new Map()
    const geometries = []
    const joints = []
    object.traverse(node => {
      if (node.isBone && !android && /torso_joint_2|neck_joint_1|arm_joint_R__2/.test(node.name)) {
        joints.push({ node, rest: node.quaternion.clone() })
      }
      if (!node.isMesh) return
      if (node.isSkinnedMesh) node.frustumCulled = false
      if (!android) geometries.push(recolor(node, npc))
      if (!materials.has(node.material)) {
        const source = node.material
        const material = source.clone()
        material.roughness = android ? .4 : .66
        if (!android) {
          material.color.set('white')
          material.vertexColors = true
        } else if (source.name === 'Main') {
          material.color.set(npc.uniform)
        } else if (source.name === 'Grey') {
          material.color.set(npc.trim)
        }
        materials.set(source, material)
      }
      node.material = materials.get(node.material)
    })
    return { object, scale, offset: -bounds.min.y * scale, mixer, materials, geometries, joints }
  }, [scene, animations, android, npc])
  const body = useRef()
  const time = useRef(world * .9)
  const actionName = useRef('')
  const current = useRef()
  const offset = useMemo(() => new Quaternion(), [])
  const position = useMemo(() => new Vector3(), [])
  const direction = useMemo(() => new Vector3(), [])
  const gesture = useRef(0)

  useEffect(() => () => {
    asset.mixer.stopAllAction()
    asset.mixer.uncacheRoot(asset.object)
    for (const material of asset.materials.values()) material.dispose()
    for (const geometry of asset.geometries) geometry.dispose()
  }, [asset])

  useFrame(({ camera }, delta) => {
    const group = body.current
    if (reduced) {
      if (android && actionName.current !== 'Standing') {
        asset.mixer.stopAllAction()
        const clip = animations.find(clip => clip.name === 'Standing')
        if (clip) asset.mixer.clipAction(clip).play()
        asset.mixer.update(0)
        actionName.current = 'Standing'
      }
      group.position.z = 0
      group.rotation.y = npc.x < 0 ? .58 : -.58
      for (const { node, rest } of asset.joints) node.quaternion.copy(rest)
      return
    }
    group.getWorldPosition(position).sub(camera.position)
    camera.getWorldDirection(direction)
    if (position.lengthSq() > 600 || (!talking && direction.dot(position.normalize()) < .22)) return
    const dt = Math.min(delta, .12)
    if (!talking) time.current += dt
    if (!android) {
      gesture.current = MathUtils.damp(gesture.current, talking ? 1 : 0, 7, dt)
      for (const { node, rest } of asset.joints) {
        const isArm = node.name.includes('arm')
        const wave = Math.sin(performance.now() / (isArm ? 290 : 420))
        const amount = (isArm ? .31 : .085) * wave * gesture.current + Math.sin(time.current * 1.7) * .016
        node.quaternion.copy(rest).multiply(offset.setFromAxisAngle(axis, amount))
      }
      return
    }

    const cycle = time.current % 12
    const outbound = cycle >= 4 && cycle < 5.5
    const returning = cycle >= 6.3 && cycle < 7.8
    const target = npc.x < 0 ? .58 : -.58
    const turn = cycle < 4 ? target : cycle < 5.5 ? 0 : cycle < 6.3
      ? Math.PI * MathUtils.smoothstep(cycle, 5.5, 6.3) : cycle < 7.8 ? Math.PI : target
    group.position.z = MathUtils.clamp(Math.min(cycle - 4, 7.8 - cycle) * .36, 0, .54)
    const facing = talking ? target : turn
    const difference = Math.atan2(Math.sin(facing - group.rotation.y), Math.cos(facing - group.rotation.y))
    group.rotation.y += difference * (1 - Math.exp(-dt * 9))
    const name = talking ? 'Wave' : outbound || returning ? 'Walking' : 'Idle'
    if (name !== actionName.current) {
      const previous = current.current
      const clip = animations.find(clip => clip.name === name)
      const action = asset.mixer.clipAction(clip).reset().play()
      if (name === 'Wave') {
        action.setLoop(LoopOnce, 1)
        action.clampWhenFinished = true
      }
      if (name === 'Walking') action.setEffectiveTimeScale(.7)
      if (previous && actionName.current !== 'Standing') action.crossFadeFrom(previous, .18)
      else if (actionName.current === 'Standing') asset.mixer.existingAction(animations.find(clip => clip.name === 'Standing'))?.stop()
      current.current = action
      actionName.current = name
    }
    asset.mixer.update(dt)
  })

  return <group ref={body} rotation={[0, npc.x < 0 ? .58 : -.58, 0]}>
    <group scale={asset.scale} position={[0, asset.offset, 0]}>
      <primitive object={asset.object} dispose={null}/>
    </group>
    {world === 3 && <mesh position={[0, 1.68, .035]}>
      <sphereGeometry args={[.168, 18, 12, 0, Math.PI * 2, 0, Math.PI * .63]}/>
      <meshStandardMaterial color="#acc9ee" metalness={.52} roughness={.23} transparent opacity={.76}/>
    </mesh>}
  </group>
}

function StandIn({ accent }) {
  return <group>
    <mesh position={[0, .84, 0]}><capsuleGeometry args={[.26, .7, 5, 12]}/><meshStandardMaterial color={accent}/></mesh>
    <mesh position={[0, 1.5, 0]}><sphereGeometry args={[.22, 16, 12]}/><meshStandardMaterial color="#edf4ee"/></mesh>
  </group>
}

export default function StationNPC({ npc, world, reduced, talk, accent, active }) {
  const post = npcPost(npc)
  const fallback = <StandIn accent={accent}/>
  const hover = (event, on) => {
    event.stopPropagation()
    event.nativeEvent.target.style.cursor = on ? 'pointer' : ''
  }
  return <group position={[post.x, 0, -post.r]} onClick={event => { event.stopPropagation(); talk(0) }}
    onPointerOver={event => hover(event, true)} onPointerOut={event => hover(event, false)}>
    <mesh position={[0, .94, .22]}>
      <boxGeometry args={[1.24, 1.88, 1.34]}/>
      <meshBasicMaterial colorWrite={false} depthWrite={false}/>
    </mesh>
    <ModelBoundary fallback={fallback}><Suspense fallback={fallback}>
      <Avatar npc={npc} world={world} reduced={reduced} talking={active === 0}/>
    </Suspense></ModelBoundary>
    <MuseumSign at={[0, 2.06, .31]} width={1.78} lines={[npc.name, npc.role]} accent={accent}/>
  </group>
}
