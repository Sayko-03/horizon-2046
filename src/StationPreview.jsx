import { useLayoutEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Box3, Sphere, Spherical, Vector3 } from 'three'
import StationArtifact from './StationArtifact'
import { themes } from './departmentDesign'

function PreviewScene({ world, model, controls }) {
  const artifact = useRef()
  const { camera, invalidate, size } = useThree()
  useLayoutEffect(() => {
    if (!artifact.current || !controls.current || !size.width || !size.height) return
    const bounds = new Box3().setFromObject(artifact.current)
    if (bounds.isEmpty()) return
    const sphere = bounds.getBoundingSphere(new Sphere())
    const radius = Math.max(sphere.radius, .05)
    const halfFov = camera.fov * Math.PI / 360
    const limitingFov = Math.min(halfFov, Math.atan(Math.tan(halfFov) * camera.aspect))
    const distance = radius / Math.sin(limitingFov) * 1.18
    const orbit = controls.current
    orbit.target.copy(sphere.center)
    Object.assign(orbit, { minDistance: radius * .7, maxDistance: distance * 3 })
    camera.position.copy(sphere.center).addScaledVector(new Vector3(2, 1.1, 3).normalize(), distance)
    Object.assign(camera, { near: Math.max(.001, radius / 200), far: distance * 5 })
    camera.updateProjectionMatrix()
    orbit.update()
    orbit.saveState()
    invalidate()
  }, [camera, controls, invalidate, model, world, size.width, size.height])

  return <>
    <color attach="background" args={['#e0e9e8']}/>
    <hemisphereLight args={['#fffaf1', '#627988', 2.6]}/>
    <directionalLight position={[3, 6, 5]} intensity={2.5}/>
    <group ref={artifact}>
      <StationArtifact type={model} accent={themes[world].accent} reduced/>
    </group>
    <OrbitControls ref={controls} enablePan={false} enableDamping={false} enableZoom enableRotate onChange={invalidate}/>
  </>
}

export default function StationPreview({ world, model }) {
  const controls = useRef()
  function adjustView(turn = 0, zoom = 1) {
    const orbit = controls.current
    if (!orbit) return
    const offset = orbit.object.position.clone().sub(orbit.target)
    const spherical = new Spherical().setFromVector3(offset)
    spherical.theta += turn
    spherical.radius = Math.max(orbit.minDistance, Math.min(orbit.maxDistance, spherical.radius * zoom))
    orbit.object.position.copy(orbit.target).add(new Vector3().setFromSpherical(spherical))
    orbit.update()
  }
  return <div className="station-preview">
    <div className="station-preview-viewport" role="region" aria-label="Interactive 3D model">
      <Canvas frameloop="demand" dpr={1} camera={{ position: [2, 1.3, 3.1], fov: 36 }}>
        <PreviewScene world={world} model={model} controls={controls}/>
      </Canvas>
    </div>
    <p className="station-preview-hint">Drag to rotate · Scroll to zoom · Pinch on touchscreens</p>
    <section className="station-preview-actions" aria-label="Model view controls">
      <button onClick={() => adjustView(-Math.PI / 6)}>Rotate left</button>
      <button onClick={() => adjustView(Math.PI / 6)}>Rotate right</button>
      <button aria-label="Zoom in" onClick={() => adjustView(0, .8)}>Zoom +</button>
      <button aria-label="Zoom out" onClick={() => adjustView(0, 1.25)}>Zoom −</button>
      <button onClick={() => controls.current?.reset()}>Reset view</button>
    </section>
  </div>
}
