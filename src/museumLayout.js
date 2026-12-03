import { rooms } from './exhibits.js'

export const eyeHeight = 1.72
export const entrance = { x: 0, z: 12, facing: 0 }
export const galleryStops = rooms.map((_, i) => ({ x: (i - 2) * 12, z: -9.7, facing: 0 }))
export const displayPosition = (i, j) => ({ x: galleryStops[i].x + (j ? 2.55 : -2.55), z: -12.7 })

const solid = (x, z, w, d, h, color) => ({ x, z, w, d, h, color })

export const envelope = [
  solid(-30, 0, .4, 30, 6.8, '#26394a'),
  solid(30, 0, .4, 30, 6.8, '#26394a'),
  solid(0, -15, 60, .4, 6.8, '#1c2c3a'),
  solid(0, 15, 60, .4, 6.8, '#243643'),
]
export const vestibuleWalls = [-1, 1].map(side => solid(side * 17, 8.4, 26, .5, 6.8, '#263949'))
export const galleryWalls = galleryStops.flatMap(({ x }, i) => [
  solid(x - 4.65, -8.65, 2.7, .6, 5, '#263b4a'),
  solid(x + 4.65, -8.65, 2.7, .6, 5, '#263b4a'),
  ...(i ? [solid(x - 6, -11.83, .35, 6.35, 5, '#283d4c')] : []),
])
export const reception = solid(-3.2, 5.9, 3, 1.25, 1.04, '#314350')
export const benches = [-22, -11, 11, 22].map(x => solid(x, 3.55, 3.6, 1.1, .52, '#394651'))
export const planters = [-17, -7, 7, 17].map(x => solid(x, 6.9, 1.5, 1.5, .62, '#344552'))
export const displayBases = galleryStops.flatMap((_, i) => [0, 1].map(j => {
  const { x, z } = displayPosition(i, j)
  return solid(x, z, 1.6, 1.55, 1, '#334a60')
}))

export const solids = [...envelope, ...vestibuleWalls, ...galleryWalls, reception, ...benches, ...planters, ...displayBases]

export function galleryAt({ x, z }) {
  return z < -8.95 ? galleryStops.findIndex(stop => Math.abs(x - stop.x) < 6) : -1
}

export function locationName(position) {
  const gallery = galleryAt(position)
  if (gallery >= 0) return rooms[gallery].name
  return position.z >= 8.4 ? 'Entrance' : 'Concourse'
}
