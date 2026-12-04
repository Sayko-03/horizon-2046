import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BoxGeometry, CylinderGeometry, MeshBasicMaterial, MeshStandardMaterial, Object3D, TorusGeometry, Vector3 } from 'three'

const steel = '#92abb9'
const dark = '#233745'
const unitBox = new BoxGeometry()
const cylinders = new Map()
const rings = new Map()
const materials = new Map()

function finish(color, glow = false) {
  const key = color + glow
  if (!materials.has(key)) materials.set(key, glow ? new MeshBasicMaterial({ color }) :
    new MeshStandardMaterial({ color, metalness: .34, roughness: .46 }))
  return materials.get(key)
}

function Box({ p, s, c = steel, r, glow }) {
  return <mesh position={p} rotation={r} scale={s} geometry={unitBox} material={finish(c, glow)}/>
}
function Tube({ p, r, size, c = steel, length = .7, sides = 24 }) {
  if (!cylinders.has(sides)) cylinders.set(sides, new CylinderGeometry(1, 1, 1, sides))
  return <mesh position={p} rotation={r} scale={[size, length, size]} geometry={cylinders.get(sides)} material={finish(c)}/>
}
function Ring({ p, r, size, c, thickness = .045 }) {
  const key = size + '/' + thickness
  if (!rings.has(key)) rings.set(key, new TorusGeometry(size, thickness, 8, 28))
  return <mesh position={p} rotation={r} geometry={rings.get(key)} material={finish(c)}/>
}
function BoxArray({ items, color, glow }) {
  const instances = useRef()
  useLayoutEffect(() => {
    const transform = new Object3D()
    for (const [index, [position, size, rotation]] of items.entries()) {
      transform.position.set(...position)
      transform.scale.set(...size)
      transform.rotation.set(...(rotation ?? [0, 0, 0]))
      transform.updateMatrix()
      instances.current.setMatrixAt(index, transform.matrix)
    }
    instances.current.instanceMatrix.needsUpdate = true
    instances.current.computeBoundingSphere()
  }, [items])
  return <instancedMesh ref={instances} args={[unitBox, finish(color, glow), items.length]}/>
}
const horizontal = [Math.PI / 2, 0, 0]
const axle = [0, 0, Math.PI / 2]
const branches = [-1, 1]

export default function StationArtifact({ type, accent, reduced }) {
  const motion = useRef()
  const sight = useMemo(() => [new Vector3(), new Vector3()], [])
  useFrame(({ clock, camera }) => {
    if (!motion.current || reduced) return
    const [toward, forward] = sight
    motion.current.getWorldPosition(toward).sub(camera.position)
    if (toward.lengthSq() > 625 || camera.getWorldDirection(forward).dot(toward.normalize()) < .1) return
    const t = clock.elapsedTime
    if (type === 'arm') motion.current.rotation.z = -.24 + Math.sin(t * 1.1) * .42
    if (type === 'turbine') motion.current.rotation.z = t * 2.2
    if (type === 'globe') motion.current.rotation.y = t * .35
    if (type === 'scanner') motion.current.position.z = Math.sin(t * 1.2) * .3
    if (type === 'drone') motion.current.position.y = .35 + Math.sin(t * 1.5) * .14
    if (type === 'water') motion.current.position.y = -.03 + Math.sin(t) * .015
  })

  switch (type) {
    case 'terminal':
    case 'desk':
    case 'camera':
    case 'table':
      return <>
        <Box p={[0, -.32, 0]} s={[1.25, .1, .72]} c={dark}/>
        {branches.map(side => <Box key={side} p={[side * .46, -.04, -.05]} s={[.12, .56, .14]}/>)}
        <Box p={[0, .24, 0]} s={[1.5, .09, .78]}/>
        {type !== 'table' && <>
          <Box p={[0, .55, -.28]} s={[1.07, .54, .11]} c={dark} r={[-.12, 0, 0]}/>
          <Box p={[0, .55, -.216]} s={[.94, .42, .019]} c={accent} glow/>
          {[-.22, .1, .35].map((x, i) => <Box key={x} p={[x, .41 + i * .07, -.2]} s={[.12, .03 + i * .055, .01]} c="#183446"/>)}
        </>}
        {type === 'camera' && <Tube p={[0, .88, -.23]} size={.12} length={.19} r={horizontal} c={dark}/>}
        {type === 'table' && branches.map(side => <Box key={side} p={[side * .36, .32, 0]} s={[.4, .065, .27]} c={accent}/>)}
      </>
    case 'solar':
      return <group rotation={[-.47, -.25, 0]}>
        <Box p={[0, -.26, 0]} s={[1.82, .18, .99]} c={steel}/>
        <BoxArray color="#263e65" items={Array.from({length: 18}, (_, i) =>
          [[(i % 6 - 2.5) * .28, -.15, (Math.floor(i / 6) - 1) * .28], [.263,.035,.263]])}/>
        <BoxArray color="#9fbbcb" items={Array.from({length: 12}, (_, i) =>
          [[(i % 6 - 2.5) * .28, -.13, Math.floor(i / 6) * .54 - .27], [.24,.009,.017]])}/>
      </group>
    case 'chip':
      return <>
        <Box p={[0,-.25,0]} s={[1.66,.12,1.05]} c="#285359"/>
        <Box p={[0,-.09,0]} s={[.8,.2,.65]} c={dark}/>
        <Box p={[0,.018,0]} s={[.58,.035,.46]} c={accent}/>
        <BoxArray color="#d4a963" items={Array.from({length: 22}, (_, i) =>
          [[(i%11-5)*.11,-.16,i<11?-.4:.4], [.036,.036,.16]])}/>
      </>
    case 'books':
      return <>
        <Box p={[0,-.27,0]} s={[1.7,.13,.72]} c="#845e46"/>
        {Array.from({length: 8}, (_, i) => <group key={i} position={[(i-3.5)*.185,.05 + (i%3)*.04,0]}
          rotation={[0,0,i===7?-.14:0]}>
          <Box s={[.152, .52 + i%3*.08, .42]} c={['#934f58','#416665','#a77b52',accent][i%4]}/>
          <Box p={[0,.086,.22]} s={[.114,.027,.018]} c="#e5c590"/>
        </group>)}
      </>
    case 'battery':
    case 'server':
    case 'press':
    case 'transformer': {
      const cells = type === 'battery' || type === 'transformer'
      return <group rotation={[0, -.18, 0]}>
        <Box p={[0, -.27, 0]} s={[1.65, .12, .94]} c={dark}/>
        {cells ? Array.from({length: 6}, (_, i) => <group key={i} position={[(i%3-1)*.48,.007, i<3?-.25:.25]}>
          <Tube size={.144} length={type==='battery'?.43:.51} c={i%2?accent:steel}/>
          <Tube p={[0,.25,0]} size={.062} length={.071} c="#cec2a0"/>
        </group>) : <>
          <Box p={[0,.15,0]} s={[1.42,.73,.75]} c={dark}/>
          <BoxArray color={steel} items={Array.from({length: 4}, (_, i)=>[[0,i*.145-.1,.39],[1.31,.112,.054]])}/>
          <BoxArray color={accent} glow items={Array.from({length: 4}, (_, i)=>[[.49,i*.145-.1,.425],[.038,.027,.009]])}/>
        </>}
        {type === 'press' && <Box p={[0,.55,0]} s={[1.55,.15,.56]} c={steel}/>}
      </group>
    }
    case 'arm':
      return <>
        <Tube p={[0, -.24, 0]} size={.34} length={.2} c={dark}/>
        <Tube p={[0, .03, 0]} size={.15} length={.46} c={accent}/>
        <group ref={motion} position={[0, .24, 0]}>
          <Tube size={.19} length={.21} r={horizontal} c={dark}/>
          <Box p={[.32, 0, 0]} s={[.63, .19, .23]} c={accent}/>
          <Tube p={[.65, 0, 0]} size={.12} length={.25} r={horizontal} c={dark}/>
          <Box p={[.72, -.18, 0]} s={[.13, .34, .18]}/>
          {branches.map(side => <Box key={side} p={[.72 + side * .11, -.36, 0]} s={[.06, .16, .14]} c={dark}/>)}
        </group>
      </>
    case 'drone':
      return <group ref={motion} position={[0, .48, 0]}>
        <Box s={[.6, .16, .38]} c={dark}/>
        {branches.flatMap(x => branches.map(z => <group key={x + ',' + z} position={[x * .54, 0, z * .47]}>
          <Box p={[-x * .15, 0, -z * .14]} s={[.44, .065, .11]} r={[0, x * z * -.73, 0]} c={steel}/>
          <Ring r={horizontal} size={.22} c={accent}/>
          <Box s={[.37, .02, .066]} c={steel}/>
        </group>))}
      </group>
    case 'scanner':
    case 'reactor':
    case 'capsule':
    case 'cryostat':
      return <>
        <Box p={[0, -.3, 0]} s={[1.65, .14, 1.1]} c={dark}/>
        {type === 'scanner' ? <group ref={motion} position={[0, 0, -.1]}>
          <Ring p={[0, .36, 0]} size={.56} c={steel} thickness={.14}/>
          <Ring p={[0, .36, .1]} size={.49} c={accent}/>
          <Box p={[0, .1, .18]} s={[.42, .08, 1.18]}/>
        </group> : <group rotation={type === 'capsule' ? [0, 0, -.25] : undefined}>
          <Tube p={[0, .31, 0]} size={.43} length={.95} c={type === 'capsule' ? '#c2e1de' : dark}/>
          {[-.16, .14, .51, .76].map(y => <Ring key={y} p={[0, y, 0]} r={horizontal} size={.46} c={accent}/>)}
          {branches.map(x => <Tube key={x} p={[x * .5, .27, 0]} size={.06} length={.88}/>)}
        </group>}
      </>
    case 'vial':
    case 'helix':
      return <>
        <Box p={[0, -.31, 0]} s={[1.29, .1, .55]} c={dark}/>
        {type === 'vial' ? [-.4, 0, .4].map((x,i) => <group key={x}>
          <Tube p={[x, .04, 0]} size={.125} length={.49} c={i % 2 ? accent : '#c8e3ea'}/>
          <Tube p={[x, .31, 0]} size={.13} length={.1} c={steel}/>
        </group>) : Array.from({ length: 13 }, (_, i) => <group key={i} position={[0, i * .077 - .24, 0]} rotation={[0, i * .49, 0]}>
          <Box s={[.53, .035, .04]} c={steel}/>
          {branches.map(side => <mesh key={side} position={[side * .27, 0, 0]}><sphereGeometry args={[.062, 10, 8]}/><meshStandardMaterial color={side > 0 ? accent : '#6caec3'}/></mesh>)}
        </group>)}
      </>
    case 'globe':
    case 'rocket':
    case 'telescope':
    case 'satellite':
      return <group ref={motion}>
        {type === 'globe' ? <>
          <mesh position={[0,.21,0]}><sphereGeometry args={[.49,28,18]}/><meshStandardMaterial color="#3981a3"/></mesh>
          {[-.2, .04, .3].map(y => <Ring key={y} p={[0,.21+y,0]} size={Math.sqrt(.24-y*y)} r={horizontal} c={accent} thickness={.015}/>)}
          <Ring p={[0,.21,0]} size={.68} r={[.82,.3,0]} c={steel}/>
        </> : <>
          <Tube p={[0,.28,0]} size={.21} length={.93} c={steel} r={type === 'telescope' ? [0,0,-.66] : undefined}/>
          {type === 'rocket' && <mesh position={[0,.95,0]}><coneGeometry args={[.21,.41,24]}/><meshStandardMaterial color={accent}/></mesh>}
          {type === 'telescope' && <group position={[.3,.62,.08]} rotation={[.12,-.2,-.16]}>
            {Array.from({length: 7}, (_, i) => <Tube key={i} p={i===6?[0,0,0]:[Math.cos(i*Math.PI/3)*.21,Math.sin(i*Math.PI/3)*.21,0]}
              size={.117} length={.046} r={horizontal} sides={6} c={i%2?'#d7aa57':'#efcd83'}/>)}
          </group>}
          {type === 'satellite' && branches.map(side => <group key={side}>
            <Box p={[side*.57,.32,0]} s={[.63,.06,.43]} c="#36628e"/>
            {[-.14,0,.14].map(z => <Box key={z} p={[side*.57,.36,z]} s={[.56,.015,.02]} c={accent}/>)}
          </group>)}
        </>}
      </group>
    case 'garden':
    case 'greenhouse':
    case 'city':
    case 'tower':
    case 'water':
      return <>
        <Box p={[0,-.28,0]} s={[1.7,.16,1]} c={type==='water' ? dark : '#596a56'}/>
        {type==='water' ? <group ref={motion}><Box p={[0,-.13,0]} s={[1.52,.065,.83]} c="#549db1"/><Box p={[.4,.08,-.12]} s={[.44,.15,.57]} c={accent}/></group> :
          Array.from({length:6},(_,i)=>{
            const x=(i%3-1)*.47,z=i<3?-.26:.26
            return type==='city'||type==='tower' ? <group key={i}>
              <Box p={[x,i*.051,z]} s={[.31,.36+i*.1,.33]} c={i%2?steel:'#55717a'}/>
              {[0,1,2].map(k=><Box key={k} p={[x,-.06+k*.088,z+.17]} s={[.23,.024,.013]} c={accent} glow/> )}
            </group> : <group key={i}>
              <Tube p={[x,.11,z]} size={.024} length={.52} c="#647b43"/>
              <mesh position={[x,.34+z*.1,z]} scale={[.68,1,.65]}><icosahedronGeometry args={[.19,1]}/><meshStandardMaterial color={i%2?'#81a963':'#477e68'}/></mesh>
            </group>
          })}
        {type==='greenhouse' && branches.map(side=><Box key={side} p={[side*.34,.52,0]} s={[.84,.055,1.01]} r={[0,0,side*-.45]} c={steel}/>)}
      </>
    case 'turbine':
      return <>
        <Tube p={[0,.09,0]} size={.081} length={.85}/>
        <group ref={motion} position={[0,.54,.071]}>
          <Tube size={.15} length={.18} r={horizontal} c={accent}/>
          {[0,1,2].map(i=><group key={i} rotation={[0,0,i*Math.PI*2/3]}><Box p={[.34,.04,0]} s={[.5,.11,.058]} c={steel} r={[.2,0,.2]}/></group>)}
        </group>
      </>
    case 'headset':
      return <>
        <Ring p={[0, .2, 0]} size={.48} c={steel} thickness={.067}/>
        <Box p={[0, .15, .25]} s={[.95, .34, .22]} c={dark}/>
        <Box p={[0, .17, .37]} s={[.79, .19, .027]} c={accent} glow/>
        {branches.map(side => <Tube key={side} p={[side * .47, .15, 0]} r={axle} size={.17} length={.16} />)}
      </>
    case 'scales':
      return <>
        <Tube p={[0,.1,0]} size={.07} length={.84} c={accent}/>
        <Box p={[0,.5,0]} s={[1.23,.065,.073]}/>
        {branches.map(side=><group key={side}>
          <Tube p={[side*.53,.34,0]} size={.016} length={.31}/>
          <Tube p={[side*.53,.15,0]} size={.24} length={.078} c={accent}/>
        </group>)}
      </>
    default: {
      const train = type === 'train'
      const bike = type === 'bike'
      const sub = type === 'submersible'
      return <group rotation={[0,-.23,0]}>
        {sub ? <Tube p={[0,.14,0]} size={.23} length={1.38} r={axle} c={accent}/> :
          <Box p={[0,.09,0]} s={[train?1.68:1.22,bike?.1:.31,bike?.12:.62]} c={accent}/>}
        <Box p={[train?0:-.14,.31,0]} s={[train?1.48:.55,.29,bike?.15:.51]} c={sub?steel:'#3b687c'}/>
        {branches.flatMap(x=>(bike ? [0] : branches).map(z=><Tube key={x+','+z} p={[x*.52,-.12,z*(bike?.03:.32)]} size={bike?.28:.18} length={.11} r={horizontal} c={dark}/>))}
        {train && branches.map(z=><Box key={z} p={[0,-.31,z*.31]} s={[1.92,.045,.07]} c={steel}/>)}
        {sub && <Ring p={[.72,.14,0]} size={.19} r={[0,Math.PI/2,0]} c={steel}/>}
      </group>
    }
  }
}
