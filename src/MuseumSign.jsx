import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

export default function MuseumSign({ at, width, lines, accent = '#a9edff', rotation = 0 }) {
  const [title, subtitle] = lines
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#f0eee7'
    ctx.fillRect(0, 0, 1024, 256)
    ctx.fillStyle = accent
    ctx.fillRect(0, 0, 1024, 8)
    ctx.fillStyle = '#263b48'
    ctx.font = '500 76px Arial'
    ctx.fillText(title, 45, subtitle ? 111 : 153, 934)
    ctx.fillStyle = '#52656c'
    ctx.font = '42px Arial'
    if (subtitle) ctx.fillText(subtitle, 45, 190, 934)
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 4
    return map
  }, [accent, title, subtitle])
  useEffect(() => () => texture.dispose(), [texture])

  return <mesh position={at} rotation={[0, rotation, 0]}>
    <planeGeometry args={[width, width / 4]}/>
    <meshBasicMaterial map={texture} toneMapped={false}/>
  </mesh>
}
