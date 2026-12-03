import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'
import { rooms } from './exhibits'
import { benches, displayBases, displayPosition, envelope, galleryStops, galleryWalls, planters, reception, vestibuleWalls } from './museumLayout'

function Box({ at, size, color, glow = false, onClick }) {
  return <mesh position={at} onClick={onClick}>
    <boxGeometry args={size}/>
    {glow ? <meshBasicMaterial color={color} toneMapped={false}/> :
      <meshStandardMaterial color={color} roughness={.68} metalness={.16}/>}
  </mesh>
}

function Solid({ part }) {
  return <Box at={[part.x, part.h / 2, part.z]} size={[part.w, part.h, part.d]} color={part.color} onClick={event => event.stopPropagation()}/>
}

function Sign({ at, width, lines, accent = '#a9edff', rotation = 0 }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#0b1823'
    ctx.fillRect(0, 0, 1024, 256)
    ctx.fillStyle = accent
    ctx.fillRect(0, 0, 1024, 8)
    ctx.font = '600 76px Arial'
    ctx.fillText(lines[0], 45, 111, 934)
    ctx.fillStyle = '#e2eff5'
    ctx.font = '42px Arial'
    ctx.fillText(lines[1], 45, 190, 934)
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 4
    return map
  }, [accent, lines])
  useEffect(() => () => texture.dispose(), [texture])

  return <mesh position={at} rotation={[0, rotation, 0]}>
    <planeGeometry args={[width, width / 4]}/>
    <meshBasicMaterial map={texture} toneMapped={false}/>
  </mesh>
}

function Floor({ onWalk }) {
  const stone = useMemo(() => {
    const tile = document.createElement('canvas')
    tile.width = tile.height = 256
    const ctx = tile.getContext('2d')
    ctx.fillStyle = '#8d9ba3'
    ctx.fillRect(0, 0, 256, 256)
    let seed = 2046
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed / 4294967296
    }
    for (let i = 0; i < 5500; i++) {
      ctx.fillStyle = i % 2 ? '#354b5c22' : '#e3edf52b'
      ctx.fillRect(random() * 256, random() * 256, 1 + random() * 3, 1 + random() * 2)
    }
    ctx.strokeStyle = '#3e4e57'
    ctx.lineWidth = 1.6
    ctx.strokeRect(0, 0, 256, 256)
    const map = new CanvasTexture(tile)
    map.colorSpace = SRGBColorSpace
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.set(30, 15)
    map.anisotropy = 4
    return map
  }, [])
  useEffect(() => () => stone.dispose(), [stone])

  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} onClick={onWalk}>
      <planeGeometry args={[60, 30]}/>
      <meshStandardMaterial map={stone} color="#879ca7" roughness={.83}/>
    </mesh>
    {[-1, 1].map(side => <group key={side}>
      <Box at={[side * 3.5, .012, 3]} size={[.035, .016, 23]} color="#81c6d5"/>
      <Box at={[0, .01, -3.8 + side * 1.45]} size={[56, .014, .032]} color="#638492"/>
    </group>)}
    {galleryStops.map(({ x }, i) => <group key={x}>
      <Box at={[x, .012, -11.86]} size={[10.65, .016, 5.6]} color="#253440"/>
      <Box at={[x, .02, -8.65]} size={[6.55, .02, .085]} color={rooms[i].color}/>
    </group>)}
  </>
}

function Concourse() {
  return <>
    <Box at={[0, 6.8, 0]} size={[60, .28, 30]} color="#192a39"/>
    <Box at={[0, 5.62, 8.4]} size={[8.05, 2.38, .55]} color="#253a4b"/>
    <Box at={[0, 4.38, 8.4]} size={[8, .045, .6]} color="#a3dff0" glow/>
    <Sign at={[0, 5.2, 8.69]} width={4.4} lines={['HORIZON 2046', 'Museum of Human Achievements']}/>
    <Sign at={[0, 5.1, 8.09]} width={4.2} lines={['ENTRANCE', 'Return through the central passage']} rotation={Math.PI}/>
    <Box at={[0, 5.65, -8.65]} size={[60, 1.3, .61]} color="#293f50"/>
    <Sign at={[0, 5.67, -8.33]} width={6.3} lines={['HORIZON 2046', 'Museum of Human Achievements']}/>
    <Box at={[0, 6.19, -.6]} size={[5.4, .12, 16.5]} color="#2f4251"/>
    <Solid part={reception}/>
    <Box at={[reception.x, 1.06, reception.z]} size={[2.98, .06, 1.22]} color="#9faeb2"/>
    <Sign at={[-3.2, .67, 6.53]} width={2.88} lines={['RECEPTION', 'Five galleries ahead']}/>
    {benches.map(bench => <group key={bench.x}>
      <Solid part={bench}/>
      <Box at={[bench.x, .57, bench.z]} size={[3.6, .14, 1.08]} color="#a98f73"/>
    </group>)}
    {planters.map(planter => <group key={planter.x}>
      <Solid part={planter}/>
      <Box at={[planter.x, .63, planter.z]} size={[1.4, .04, 1.4]} color="#172b28"/>
      {Array.from({length: 7}, (_, i) => {
        const angle = i * Math.PI * 2 / 7
        return <mesh key={i} position={[planter.x + .31 * Math.cos(angle), 1, planter.z + .31 * Math.sin(angle)]}
          rotation={[.3 * Math.sin(angle), angle, -.3 * Math.cos(angle)]} scale={[.24, .64 + i % 3 * .13, .13]}>
          <icosahedronGeometry args={[1, 1]}/>
          <meshStandardMaterial color={i % 2 ? '#447764' : '#679681'} roughness={.9}/>
        </mesh>
      })}
    </group>)}
    {[-24, -12, 0, 12, 24].map(x => <group key={x}>
      <Box at={[x, 6.35, -.6]} size={[.38, .55, 17]} color="#324655"/>
      <Box at={[x, 6.06, -.6]} size={[.12, .04, 16.5]} color="#c5e7ed" glow/>
    </group>)}
    {[-5.7, 5.7].map(z => <group key={z}>
      <Box at={[0, 6.58, z]} size={[59, .36, .45]} color="#263a4a"/>
      <Box at={[0, 6.38, z]} size={[57, .04, .12]} color="#8aadbd" glow/>
    </group>)}
    <Box at={[0, 6.45, 11.8]} size={[7, .05, 2.2]} color="#c8e9f3" glow/>
  </>
}

function Artifact({ room, variant, color }) {
  const detail = variant ? '#e2eef1' : color
  if (room === 0) return <group rotation={[.24, 0, .32]}>
    <Box at={[0, 0, 0]} size={[.82, .25, .82]} color="#192e40"/>
    <Box at={[0, .15, 0]} size={[.46, .08, .46]} color={detail} glow/>
    {[-.3, -.15, 0, .15, .3].map(x => <group key={x}>
      <Box at={[x, -.03, 0]} size={[.045, .055, 1.02]} color={color}/>
      <Box at={[0, -.03, x]} size={[1.02, .055, .045]} color={color}/>
    </group>)}
  </group>
  if (room === 1) return Array.from({length: 11}, (_, i) =>
    <group key={i} position={[0, (i - 5) * .105, 0]} rotation={[0, i * .55, 0]}>
      <Box at={[0, 0, 0]} size={[.47, .025, .025]} color={detail}/>
      {[-1, 1].map(side => <mesh key={side} position={[side * .25, 0, 0]}>
        <sphereGeometry args={[.07, 10, 8]}/><meshStandardMaterial color={color}/>
      </mesh>)}
    </group>)
  if (room === 2) return <>
    <mesh><icosahedronGeometry args={[.49, 2]}/><meshStandardMaterial color={detail} flatShading roughness={.56}/></mesh>
    <mesh rotation={[1.2, .5, 0]}><torusGeometry args={[.65, .022, 8, 36]}/><meshBasicMaterial color={color}/></mesh>
  </>
  if (room === 3) return Array.from({length: 7}, (_, i) =>
    <mesh key={i} position={i === 6 ? [0, 0, 0] : [Math.cos(i * Math.PI / 3) * .34, Math.sin(i * Math.PI / 3) * .34, 0]}
      rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[.188, .188, .08, 6]}/><meshStandardMaterial color={variant ? color : '#e4b969'} metalness={.4} roughness={.32}/>
    </mesh>)
  return [-1, 0, 1].map(side => <group key={side} position={[side * .33, Math.abs(side) * -.1, 0]}>
    <mesh position={[0, .27, 0]}><sphereGeometry args={[.105, 12, 8]}/><meshStandardMaterial color={detail}/></mesh>
    <mesh><capsuleGeometry args={[.095, .22, 4, 8]}/><meshStandardMaterial color={color}/></mesh>
  </group>)
}

function Exhibit({ i, j, onInspect, reducedMotion }) {
  const model = useRef()
  const { x, z } = displayPosition(i, j)
  const { color, items } = rooms[i]
  const [year, title, category] = items[j]
  useFrame((_, delta) => {
    if (!reducedMotion) model.current.rotation.y += Math.min(delta, .05) * .32
  })
  return <group position={[x, 0, z]} onClick={event => onInspect(event, i, j)}>
    <Box at={[0, .5, 0]} size={[1.6, 1, 1.55]} color={displayBases[i * 2 + j].color}/>
    <Box at={[0, .99, 0]} size={[1.59, .04, 1.54]} color={color} glow/>
    <Sign at={[0, .68, .778]} width={1.5} lines={[title, `${year} · ${category}`]} accent={color}/>
    <group ref={model} position={[0, 1.72, 0]}><Artifact room={i} variant={j} color={color}/></group>
    <mesh position={[0, 1.68, 0]}>
      <boxGeometry args={[1.59, 1.33, 1.54]}/>
      <meshBasicMaterial transparent opacity={0} depthWrite={false}/>
    </mesh>
  </group>
}

function Gallery({ i, x, onInspect, reducedMotion }) {
  const room = rooms[i]
  return <group>
    <Box at={[x, 5, -11.9]} size={[11.95, .22, 6.35]} color="#1d2d3a"/>
    <Box at={[x, 4.51, -8.65]} size={[6.6, .98, .6]} color="#1b2a36"/>
    <Sign at={[x, 4.51, -8.34]} width={4.7} lines={[room.tag, room.name]} accent={room.color}/>
    <Sign at={[x, 3.25, -14.78]} width={7.4} lines={[room.name, 'Historical archive / Speculative futures']} accent={room.color}/>
    {[-1, 1].map(side => <group key={side}>
      <Box at={[x + side * 3.32, 2.1, -8.335]} size={[.058, 4.15, .045]} color={room.color} glow/>
      <Box at={[x + side * 3.4, 4.86, -11.8]} size={[.2, .04, 4.8]} color="#dce8ed" glow/>
      <Box at={[x + side * 4.57, 2.15, -14.75]} size={[1.1, 4.18, .13]} color={side === 1 ? '#394b58' : '#2b3c4b'}/>
    </group>)}
    <pointLight position={[x, 4, -12.4]} color={room.color} intensity={25} distance={9}/>
    {[0, 1].map(j => <Exhibit key={j} i={i} j={j} onInspect={onInspect} reducedMotion={reducedMotion}/>)}
  </group>
}

export default function MuseumInterior({ onWalk, onInspect, reducedMotion }) {
  return <>
    <color attach="background" args={['#101b26']}/>
    <fog attach="fog" args={['#20313f', 25, 75]}/>
    <ambientLight intensity={.48} color="#aec1d2"/>
    <hemisphereLight args={['#daeefa', '#465765', 2.2]}/>
    <directionalLight position={[3, 12, 8]} intensity={1.65} color="#d4eafa"/>
    <Floor onWalk={onWalk}/>
    {[...envelope, ...vestibuleWalls, ...galleryWalls].map(part => <Solid key={`${part.x},${part.z}`} part={part}/>)}
    <Concourse/>
    {galleryStops.map(({ x }, i) => <Gallery key={x} i={i} x={x} onInspect={onInspect} reducedMotion={reducedMotion}/>)}
  </>
}
