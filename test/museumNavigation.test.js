import assert from 'node:assert/strict'
import test from 'node:test'
import { displayBases, entrance, galleryStops, reception } from '../src/museumLayout.js'
import { canWalk, findRoute, slide } from '../src/museumNavigation.js'

test('every gallery and the entrance connect through clear segments', () => {
  const stops = [entrance, ...galleryStops]
  for (const from of stops) {
    for (const to of stops) {
      const route = findRoute(from, to)
      assert.ok(route)
      assert.deepEqual(route.at(-1), to)
      for (const [index, point] of route.entries()) {
        assert.ok(canWalk(route[index - 1] ?? from, point))
      }
    }
  }
})

test('route preserves a clear destination between grid points', () => {
  const destination = { x: -24.17, z: -11.19 }
  const route = findRoute(entrance, destination)
  assert.deepEqual(route?.at(-1), destination)
})

test('solid furniture cannot be selected as a walking destination', () => {
  for (const obstacle of [reception, ...displayBases]) {
    assert.equal(findRoute(entrance, obstacle), null)
  }
})

test('large movement steps cannot cross a gallery partition', () => {
  const position = { x: -20, z: -13 }
  assert.equal(canWalk(position, { x: -16, z: -13 }), false)
  slide(position, 4, 1)
  assert.deepEqual(position, { x: -20, z: -12 })
})

test('keyboard movement stops before the museum perimeter', () => {
  const position = { ...entrance }
  for (let i = 0; i < 200; i++) slide(position, .2, 0)
  assert.ok(position.x > 29 && position.x < 29.48)
})
