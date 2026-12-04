import assert from 'node:assert/strict'
import test from 'node:test'
import { narrativeMemories, memoriesAtStation } from '../src/narrativeMemories.js'
import { stationRecords } from '../src/stationRecords.js'
import { initialProgress, loadProgress, unlock } from '../src/visitorProgress.js'

test('each story memory has a modelled fictional primary station and valid supporting stations', () => {
  assert.equal(new Set(narrativeMemories.map(memory => memory.id)).size, 8)
  for (const memory of narrativeMemories) {
    const [i, j] = memory.stations[0]
    assert.ok(stationRecords[i][j].model)
    assert.equal(stationRecords[i][j].label, '2046 / Future fiction')
    for (const [world, number] of memory.stations) {
      assert.ok(stationRecords[world][number].name)
      assert.ok(memoriesAtStation(world, number).includes(memory))
    }
  }
})

test('old visit data gains an empty story trail without changing the vault unlock', () => {
  const all = Array.from({ length: 8 }, (_, i) => i)
  const old = { visited: all, fragments: all, seen: ['2:0'], answers: { 2: 2 } }
  const migrated = loadProgress({ getItem: () => JSON.stringify(old) })
  assert.deepEqual(migrated, { ...old, narrative: initialProgress.narrative })
  assert.ok(unlock(migrated))
  assert.equal(unlock({ ...initialProgress, narrative: narrativeMemories.map(memory => memory.id) }), false)
})
