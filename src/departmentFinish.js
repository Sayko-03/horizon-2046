import { useEffect, useMemo } from 'react'
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

export const architecture = [
  { ceiling: '#172932', frame: '#48616c', floor: '#486273', light: '#c2eeff', pattern: 'grid' },
  { ceiling: '#bccdce', frame: '#dce8e4', floor: '#a2afb0', light: '#effbf8', pattern: 'terrazzo' },
  { ceiling: '#25483f', frame: '#648574', floor: '#577568', light: '#d6ecc2', pattern: 'stone' },
  { ceiling: '#10192f', frame: '#364970', floor: '#384766', light: '#b1bce8', pattern: 'grid' },
  { ceiling: '#584535', frame: '#937958', floor: '#8d7155', light: '#ffe5aa', pattern: 'timber' },
  { ceiling: '#252c34', frame: '#555e62', floor: '#62584e', light: '#ffd094', pattern: 'grid' },
  { ceiling: '#233845', frame: '#708991', floor: '#53646b', light: '#bbf0fc', pattern: 'lane' },
  { ceiling: '#324842', frame: '#6d9a84', floor: '#71857d', light: '#d3f4e6', pattern: 'terrazzo' },
]

export function useDepartmentFloor(world) {
  const { floor, pattern } = architecture[world]
  const texture = useMemo(() => {
    const tile = document.createElement('canvas')
    tile.width = tile.height = 256
    const ctx = tile.getContext('2d')
    ctx.fillStyle = floor
    ctx.fillRect(0, 0, 256, 256)
    let random = 191
    for (let i = 0; i < 2600; i++) {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0
      const x = random & 255, y = random >>> 16 & 255
      ctx.fillStyle = i % 2 ? '#00000015' : '#ffffff18'
      ctx.fillRect(x, y, pattern === 'timber' ? 1 : 2 + i % 4, pattern === 'timber' ? 30 : 2 + i % 3)
    }
    if (pattern !== 'terrazzo') {
      ctx.strokeStyle = '#10242d50'
      ctx.lineWidth = 3
      for (let x = 0; x < 256; x += pattern === 'timber' ? 64 : 256) ctx.strokeRect(x, 0, 256, 256)
    }
    const map = new CanvasTexture(tile)
    map.colorSpace = SRGBColorSpace
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.set(9, 15)
    map.anisotropy = 4
    return map
  }, [floor, pattern])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

