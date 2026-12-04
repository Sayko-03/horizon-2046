import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import StationArtifact from './StationArtifact'
import { themes } from './departmentDesign'

export default function StationPreview({ world, model }) {
  const [angle, setAngle] = useState(0)
  return <div className="station-preview">
    <Canvas frameloop="demand" dpr={1} camera={{ position: [2, 1.3, 3.1], fov: 36 }}>
      <color attach="background" args={['#e0e9e8']}/>
      <hemisphereLight args={['#fffaf1', '#627988', 2.6]}/>
      <directionalLight position={[3, 6, 5]} intensity={2.5}/>
      <group rotation={[0, angle * Math.PI / 180, 0]}>
        <StationArtifact type={model} accent={themes[world].accent} reduced/>
      </group>
    </Canvas>
    <label>Rotate model <input type="range" min="0" max="360" value={angle} onChange={event => setAngle(Number(event.target.value))}/></label>
  </div>
}
