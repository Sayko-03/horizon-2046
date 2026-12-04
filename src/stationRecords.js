import { narrativeMemories } from './narrativeMemories.js'
import { stationSets } from './stationData.js'
import { stationExhibits } from './stationExhibits.js'
import { stationDetails } from './stationDetails.js'

const installations = [
  ['Concept demonstration', 'Follow the signals through a network. Connections carry and combine information as a model processes its input.'],
  ['Concept demonstration', 'The double helix models complementary DNA strands. The model shows their shape and pairing at a scale visitors can see.'],
  ['2046 / Future fiction', 'Imagine connected habitat monitoring that lets local restoration teams compare observations across land and water.'],
  ['Concept demonstration', 'Watch how orbiting bodies move around a larger body. The model deliberately uses compressed distances and enlarged objects.'],
  ['2046 / Future fiction', 'Imagine libraries and learning spaces sharing resources across languages and regions while communities retain control of their material.'],
  ['2044 / Future fiction', 'This installation imagines a future fusion power plant. Its luminous core represents plasma held within a confinement system.'],
  ['2046 / Future fiction', 'This test track imagines a coordinated network of autonomous vehicles. Shared routes can reduce empty trips and improve access.'],
  ['2046 / Future fiction', 'This neighborhood model imagines connected public transit, water reuse and planted buildings working together at district scale.'],
]

const dated = {
  'Vaccine History': '2020 / Historical',
  'Telescope Lab': '2021 / Historical',
  'Regenerative Medicine': '2042 / Future fiction',
  'Lunar Habitat': '2046 / Future fiction',
  'Autonomous Shuttle': '2046 / Future fiction',
}

const fictionStations = new Set(narrativeMemories.map(({ stations: [[world, station]] }) => world + ':' + station))

export const stationRecords = stationSets.map((stations, world) => stations.map((station, index) => {
  if (index === 0) return {
    ...station,
    label: 'Visitor orientation',
    description: 'Start here to get your bearings. Use the station map to visit the displays, talk to the department guide, or take the nearby return portal to the Temporal Nexus.',
    position: { x: 0, r: 19 },
  }
  if (index === 9) return {
    ...station,
    label: installations[world][0],
    description: installations[world][1],
    position: { x: 0, r: 39 },
  }
  const [model, description] = stationExhibits[world][index - 1]
  return { ...station, label: dated[station.name] ?? (fictionStations.has(world + ':' + index) ? '2046 / Future fiction' : 'Concept demonstration'), model, description, details: stationDetails[world][index - 1], position: station }
}))
