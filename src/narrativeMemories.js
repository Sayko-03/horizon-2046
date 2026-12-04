export const narrativeMemories = [
  {
    id: 'responsible-ai', name: 'Responsible AI',
    stations: [[0, 8], [0, 7]],
    summary: 'Audited algorithms explain decisions, record failures and give people the power to review and overturn recommendations.',
    response: 'When disinformation spreads, independent audits, source checks and clear explanations let people challenge both claims and automated decisions.',
  },
  {
    id: 'restoration-robots', name: 'Restoration Robots',
    stations: [[2, 5]],
    summary: 'Field robots help crews plant native trees, check seedling survival and map damaged habitat.',
    response: 'After extreme heat or floods, restoration crews choose suitable species, restore habitat connections and monitor survival over time.',
  },
  {
    id: 'shared-energy', name: 'Shared Energy',
    stations: [[5, 7], [5, 3], [5, 4], [5, 6]],
    summary: 'Neighborhoods connect solar panels, wind turbines, storage and essential services through a community microgrid.',
    response: 'During heatwaves, stored energy can support cooling centers and other essential loads. Local allocation rules decide who gets power when supply is limited.',
  },
  {
    id: 'healthcare-for-everyone', name: 'Healthcare for Everyone',
    stations: [[1, 4], [1, 7], [1, 1], [1, 3]],
    summary: 'Earlier diagnosis, research, remote consultations and local clinics can bring care closer to more people.',
    response: 'Phone and in-person routes keep care accessible when connectivity or equipment is unavailable. Screening still needs clinical follow-up, referrals and privacy safeguards.',
  },
  {
    id: 'vertical-farms', name: 'Vertical Farms',
    stations: [[7, 5], [7, 7]],
    summary: 'Stacked indoor crops use controlled lighting and recirculated water to grow food close to city residents.',
    response: 'Recirculation can reduce water withdrawals during shortages. Pumps and lights use energy, while crop choice, electricity and maintenance determine the wider resource trade-offs.',
  },
  {
    id: 'restored-oceans', name: 'Restored Oceans',
    stations: [[2, 3]],
    summary: 'Autonomous surface fleets collect floating waste while separate survey teams monitor and help restore marine habitats.',
    response: 'Cleanup reduces a source of harm. Habitat restoration addresses damage through separate work such as reef recovery, better water quality and long-term biodiversity monitoring.',
  },
  {
    id: 'inclusion-and-education', name: 'Inclusion and Education',
    stations: [[4, 5], [4, 2], [4, 4], [4, 6]],
    summary: 'Open educational resources, accessible design and language exchange help more people learn across disabilities and distances.',
    response: 'Offline lessons, low-bandwidth materials, captions, keyboard access and local teaching address digital divides together.',
  },
  {
    id: 'connected-communities', name: 'Connected Communities',
    stations: [[4, 7], [7, 1], [4, 9]],
    summary: 'Communities exchange knowledge and coordinate action across borders through partnerships and accessible shared spaces.',
    response: 'People organize mutual aid, verify information and agree on shared goals. Networks support those relationships and preserve local decision-making.',
  },
]

export function memoriesAtStation(world, station) {
  return narrativeMemories.filter(memory => memory.stations.some(([i, j]) => i === world && j === station))
}
