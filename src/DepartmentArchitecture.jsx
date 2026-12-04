import { architecture } from './departmentFinish'
import { roomWidthAt, roomWidths } from './museumLayout'

function Panel({ p, s, color, r, glow }) {
  return <mesh position={p} rotation={r}><boxGeometry args={s}/>
    {glow ? <meshBasicMaterial color={color} toneMapped={false}/> :
      <meshStandardMaterial color={color} roughness={.58} metalness={.23}/>}
  </mesh>
}
const sections = [19, 24, 29, 34, 39, 44]
const sides = [-1, 1]

function Canopy({ world, frame, light }) {
  if (world === 0 || world === 5) {
    return sections.map((z, j) => <group key={z} position={[0, 6.8 + (j % 2) * .35, -z]}>
      <Panel s={[17.7, .32, .37]} color={frame}/>
      <Panel p={[0, -.18, 0]} s={[world === 5 ? 8.4 : 15.5, .026, .083]} color={light} glow/>
      {world === 5 && sides.map(side => <Panel key={side} p={[side * 5.1, .32, 0]} r={[0, 0, side * .28]} s={[3, .17, .33]} color={frame}/>)}
    </group>)
  }
  if (world === 2 || world === 3) {
    return sections.map((z, index) => <group key={z} position={[0, world === 3 ? 4.65 : 4.4, -z]}>
      <mesh scale={[1, .39, 1]}>
        <torusGeometry args={[8.55, .12, 8, 32, Math.PI]}/><meshStandardMaterial color={frame} metalness={.38} roughness={.37}/>
      </mesh>
      {sides.map(side => <Panel key={side} p={[side * 5.6, 2.45, 0]} s={[.68, .038, .11]} color={light} glow/>)}
      {world === 2 && index % 2 === 0 && <Panel p={[0, 3.08, 0]} s={[4.9, .028, 1.6]} color={light} glow/>}
    </group>)
  }
  if (world === 4) {
    return Array.from({length: 12}, (_, i) => <Panel key={i} p={[(i - 5.5) * 1.5, 7.45 - (i % 2) * .24, -31]} s={[.21, .32, 28]} color={i % 3 ? frame : light} glow={i % 3 === 0}/>)
  }
  if (world === 6) {
    return <>{sides.map(side => <group key={side} position={[side * 5.3, 6.95, -31]}>
      <Panel s={[.55, .24, 28]} color={frame}/>
      <Panel p={[0, -.13, 0]} s={[.34, .024, 27.8]} color={light} glow/>
    </group>)}</>
  }
  return sections.slice(0, 5).map((z, i) => <Panel key={z} p={[world === 7 ? (i % 2 ? 3.6 : -3.6) : 0, 7.32, -z]}
    r={[0, world === 7 ? .24 : 0, 0]} s={[world === 7 ? 7 : 12, .05, world === 7 ? 2.6 : 1.25]} color={light} glow/>)
}

export default function DepartmentArchitecture({ world, accent }) {
  const { ceiling, frame, light, pattern } = architecture[world]
  return <>
    <Panel p={[0, 8.05, -31]} s={[Math.max(...roomWidths[world]) * 2 + .2, .2, 30]} color={ceiling}/>
    <Canopy world={world} frame={frame} light={light}/>
    {sides.map(side => <group key={side}>
      {sections.map((z, i) => <group key={z} position={[side * (roomWidthAt(world, z) - .21), 0, -z]}>
        <Panel p={[0, 2.84, 0]} s={[.075, world === 4 ? 3 : 4.85, i % 2 ? 3.15 : 2.03]} color={frame}/>
        <Panel p={[-side * .041, world === 4 ? 4.4 : 5.31, 0]} s={[.045, .042, i % 2 ? 3.13 : 2.01]} color={light} glow/>
      </group>)}
      <Panel p={[side * (pattern === 'lane' ? 2.9 : 2.3), .022, -26]} s={[.033, .025, 18]} color={accent} glow/>
    </group>)}
  </>
}
