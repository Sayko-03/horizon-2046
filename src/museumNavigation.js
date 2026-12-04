import { solids, roomWalls, labSolids, installationSolids, innerRadius, outerRadius, insideWorld, angles } from './museumLayout.js'

const radius = .32
const grid = .5
const minRadius=innerRadius+radius
const maxRadius=outerRadius-radius
const walls = [...solids,...[...roomWalls,...labSolids,...installationSolids].map(w=>({...w,x:w.lx,z:w.r,angle:w.a}))].map(({ x, z, w, d, angle }) => ({ angle,
  left: x - w / 2 - radius,
  right: x + w / 2 + radius,
  back: z - d / 2 - radius,
  front: z + d / 2 + radius,
}))

const local=(p,w)=>w.angle===undefined?p:{x:p.x*Math.cos(w.angle)+p.z*Math.sin(w.angle),z:p.x*Math.sin(w.angle)-p.z*Math.cos(w.angle)}
export function walkable({ x, z },world) {
  if(world!==undefined&&(world<0?Math.hypot(x,z)>=15.7:!insideWorld(world,{x,z})))return false
  return Math.hypot(x,z)>minRadius && Math.hypot(x,z)<maxRadius &&
    walls.every(wall => {if(world!==undefined&&wall.angle!==undefined&&(world<0||wall.angle!==angles[world]))return true;const p=local({x,z},wall);return p.x < wall.left || p.x > wall.right || p.z < wall.back || p.z > wall.front})
}

function axisInterval(start, end, min, max) {
  const delta = end - start
  if (!delta) return start >= min && start <= max ? [-Infinity, Infinity] : [Infinity, -Infinity]
  const first = (min - start) / delta
  const last = (max - start) / delta
  return [Math.min(first, last), Math.max(first, last)]
}

export function canWalk(from, to,world) {
  if (!walkable(from,world) || !walkable(to,world)) return false
  const dx=to.x-from.x, dz=to.z-from.z
  const t=Math.max(0,Math.min(1,-(from.x*dx+from.z*dz)/(dx*dx+dz*dz||1)))
  if(Math.hypot(from.x+t*dx,from.z+t*dz)<=minRadius)return false
  return walls.every(wall => {
    if(world!==undefined&&wall.angle!==undefined&&(world<0||wall.angle!==angles[world]))return true;
    const f=local(from,wall),g=local(to,wall)
    const [nearX, farX] = axisInterval(f.x, g.x, wall.left, wall.right)
    const [nearZ, farZ] = axisInterval(f.z, g.z, wall.back, wall.front)
    return Math.max(0, nearX, nearZ) > Math.min(1, farX, farZ)
  })
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const keyOf = ({ x, z }) => `${x},${z}`
const neighbors = [[grid, 0], [-grid, 0], [0, grid], [0, -grid]]

function connections(point,world) {
  const x = Math.round(point.x / grid) * grid
  const z = Math.round(point.z / grid) * grid
  const candidates = []
  for (const dx of [-grid, 0, grid]) {
    for (const dz of [-grid, 0, grid]) {
      const candidate = { x: x + dx, z: z + dz }
      if (canWalk(point, candidate,world)) candidates.push(candidate)
    }
  }
  return candidates.sort((a, b) => distance(a, point) - distance(b, point))
}

export function findRoute(start, destination,world) {
  if (!walkable(destination,world)) return null
  if (canWalk(start, destination,world)) return [destination]

  const goals = new Set(connections(destination,world).map(keyOf))
  if (!goals.size) return null
  const queue = connections(start,world)
  const previous = new Map(queue.map(point => [keyOf(point), null]))

  for (let i = 0; i < queue.length; i++) {
    const point = queue[i]
    if (goals.has(keyOf(point))) {
      const route = [destination]
      for (let node = point; node; node = previous.get(keyOf(node))) route.push(node)
      route.reverse()
      const smoothed = []
      let anchor = start
      for (let next = 0; next < route.length;) {
        let furthest = route.length - 1
        while (furthest > next && !canWalk(anchor, route[furthest],world)) furthest--
        anchor = route[furthest]
        smoothed.push(anchor)
        next = furthest + 1
      }
      return smoothed
    }

    for (const [dx, dz] of neighbors) {
      const next = { x: point.x + dx, z: point.z + dz }
      const key = keyOf(next)
      if (previous.has(key) || !canWalk(point, next,world)) continue
      previous.set(key, point)
      queue.push(next)
    }
  }
  return null
}

export function slide(position, dx, dz,world) {
  const across = { x: position.x + dx, z: position.z }
  if (canWalk(position, across,world)) position.x = across.x
  const forward = { x: position.x, z: position.z + dz }
  if (canWalk(position, forward,world)) position.z = forward.z
}
