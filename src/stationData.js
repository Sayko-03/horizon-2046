import {labZones,labNPCs} from './intelligenceLayout.js'
const definitions=[
  [
    "Biotech Frontier",
    [
      "Triage Portal",
      "Welcome Clinic",
      "Vaccine History",
      "Genome Lab",
      "Diagnostic Imaging",
      "Regenerative Medicine",
      "Surgical Robotics",
      "Remote Care",
      "Medical Ethics",
      "Living Genome"
    ],
    [
      "How do mRNA vaccines work?",
      "They deliver instructions for cells to produce an antigen and train immune responses."
    ],
    [
      "Can organs be grown today?",
      "Tissue engineering is an active research field; the 2042 organ exhibit is fictional."
    ]
  ],
  [
    "Living Planet",
    [
      "Arrival Garden",
      "Ecology Desk",
      "Climate Archive",
      "Ocean Restoration",
      "Smart Greenhouse",
      "Habitat Restoration Robots",
      "Water Cycle",
      "Circular Economy",
      "Climate Choices",
      "Biosphere 2046"
    ],
    [
      "Why restore reefs?",
      "Reefs support biodiversity and coastal communities."
    ],
    [
      "What can cities do?",
      "Reduce waste, protect habitats and use resources efficiently."
    ]
  ],
  [
    "Orbital Frontier",
    [
      "Arrival Airlock",
      "Mission Control",
      "Space History",
      "Telescope Lab",
      "Lunar Habitat",
      "Mars Rover",
      "Satellite Systems",
      "Orbital Research",
      "Space Responsibility",
      "Planetary Observatory"
    ],
    [
      "What does Webb observe?",
      "Infrared light from distant stars, galaxies and other objects."
    ],
    [
      "Is the lunar habitat real?",
      "This museum's 2046 habitat is a speculative design."
    ]
  ],
  [
    "Human Commons",
    [
      "Arrival Plaza",
      "Learning Desk",
      "Open Education",
      "Digital Library",
      "Immersive Learning",
      "Accessible Design",
      "Language Exchange",
      "Collaborative Studio",
      "Digital Rights",
      "Knowledge Network"
    ],
    [
      "What is open education?",
      "Learning resources shared with permissions that support access and reuse."
    ],
    [
      "Why accessibility?",
      "Accessible design helps more people participate independently."
    ]
  ],
  [
    "Energy Frontier",
    [
      "Arrival Gate",
      "Energy Desk",
      "Renewable History",
      "Wind Laboratory",
      "Solar Array",
      "Fusion Chamber",
      "Battery Storage",
      "Smart Grid",
      "Energy Choices",
      "Fusion Core"
    ],
    [
      "How does wind power work?",
      "Moving air turns a rotor that drives an electrical generator."
    ],
    [
      "Is fusion commercially ready here?",
      "The 2044 station is fictional; practical fusion power remains a research goal."
    ]
  ],
  [
    "Mobility Frontier",
    [
      "Arrival Station",
      "Transit Desk",
      "Electric Vehicle History",
      "EV Showroom",
      "Rail Systems",
      "Cycling Lab",
      "Autonomous Shuttle",
      "Mobility Planning",
      "Transport Safety",
      "Test Track"
    ],
    [
      "Why electric mobility?",
      "Electric motors can reduce direct exhaust emissions; overall impact depends on energy and manufacturing."
    ],
    [
      "What makes transit inclusive?",
      "Accessible vehicles, affordable fares and reliable connections."
    ]
  ],
  [
    "Cities of Tomorrow",
    [
      "Arrival Plaza",
      "Urban Design Desk",
      "Building History",
      "Smart Buildings",
      "Green Roofs",
      "Vertical Farms",
      "Public Transit",
      "Water Systems",
      "Urban Ethics",
      "Regenerative City"
    ],
    [
      "What are green roofs?",
      "Vegetated roofs can manage rainwater and support insulation."
    ],
    [
      "What makes a smart city?",
      "Useful technology combined with inclusive planning, privacy and sustainability."
    ]
  ]
]
export const stationSets=[labZones,...definitions.map(d=>d[1].map((name,i)=>({name,x:i===0||i===9?0:i%2?-5.6:5.6,r:i===0?19:i===9?44:22+Math.floor((i-1)/2)*6})))]
const hosts = [
  ['NOVA', 'Robotics curator', 'android', '#2989a5', '#b9eaf0', '#f1c66c'],
  ['Dr. Sato', 'Biomedical researcher', 'human', '#e4e5d9', '#397e85', '#ed9bad'],
  ['Amara', 'Restoration ecologist', 'human', '#426e55', '#b8c48b', '#d4b451'],
  ['Commander Vega', 'Orbital flight specialist', 'human', '#dddde4', '#596f9c', '#e8b454'],
  ['Samira', 'Learning archivist', 'human', '#804652', '#dec19c', '#f3d183'],
  ['ION-6', 'Fusion technician', 'android', '#b67432', '#e5bb64', '#273948'],
  ['Rowan', 'Transit engineer', 'human', '#315375', '#9ad4df', '#f4b759'],
  ['Noor', 'Urban systems planner', 'human', '#397476', '#b5d7c0', '#d9c68c'],
]
export const departmentNames = ['The Intelligence Lab', ...definitions.map(d => d[0])]
export const npcSets = hosts.map(([name, role, rig, uniform, trim, badge], world) => [{
  name, role, rig, uniform, trim, badge,
  x: world % 2 ? 3.85 : -3.85, r: 31.4,
  hello: world === 0 ? labNPCs[0].hello
    : 'Welcome to ' + departmentNames[world] + '. Ask me about the work on display or let me point you to our main installation.',
  choices: world === 0 ? labNPCs.flatMap(npc => npc.choices) : definitions[world - 1].slice(2),
}])
export const npcPost = npc => ({ x: npc.x, r: npc.r, w: 1.25, d: npc.rig === 'android' ? 2.05 : 1.05 })
export const stationFixtures=i=>stationSets[i].slice(1,9).map(z=>({x:z.x,r:z.r,w:3.1,d:2.1}))
export function stationTarget(i, j) {
  const station = stationSets[i][j]
  if (j === 9) return { x: 0, r: 44 }
  if (j >= 7) return { x: Math.sign(station.x) * (i === 6 ? 5.4 : 4.5), r: 37.3 }
  return { x: Math.sign(station.x) * 2.35, r: station.r - .65 }
}
