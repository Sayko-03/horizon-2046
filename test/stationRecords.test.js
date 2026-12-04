import assert from 'node:assert/strict'
import test from 'node:test'
import { stationRecords } from '../src/stationRecords.js'
import { stationSets } from '../src/stationData.js'

test('every station has a keyed record, with middle exhibits linked to their models', () => {
  assert.equal(stationRecords.flat().length, 80)
  for (const [world, records] of stationRecords.entries()) {
    assert.equal(new Set(records.map(record => record.name)).size, 10)
    for (const [index, record] of records.entries()) {
      assert.equal(record.name, stationSets[world][index].name)
      assert.ok(record.description.length > 35)
      assert.equal(Boolean(record.model), index > 0 && index < 9)
    }
    assert.equal(records[0].label, 'Visitor orientation')
    assert.equal(records[9].position.r, 39)
  }
})

test('dated future stations are labeled separately from historical exhibits', () => {
  const labelled = Object.fromEntries(stationRecords.flat().map(({ name, label }) => [name, label]))
  assert.equal(labelled['Vaccine History'], '2020 / Historical')
  assert.equal(labelled['Telescope Lab'], '2021 / Historical')
  assert.equal(labelled['Regenerative Medicine'], '2042 / Future fiction')
  assert.equal(labelled['Lunar Habitat'], '2046 / Future fiction')
})
