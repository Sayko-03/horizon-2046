import { angles } from './museumLayout'
import { stationSets, npcSets, departmentNames } from './stationData'
import { stationExhibits } from './stationExhibits'
import { themes } from './departmentDesign'
import MuseumSign from './MuseumSign'
import StationNPC from './StationNPC'
import StationArtifact from './StationArtifact'

function DisplayStation({ world, number, station, reduced, inspect }) {
  const { accent, wall, floor } = themes[world]
  const [type] = stationExhibits[world][number - 1]
  return <group position={[station.x, 0, -station.r]} onClick={event => inspect(event, world, number, station)}>
    <mesh position={[0, .02, 0]}><boxGeometry args={[4.4, .035, 3.5]}/><meshStandardMaterial color={floor} roughness={.72}/></mesh>
    <mesh position={[0, .48, 0]}><boxGeometry args={[3.1, .96, 2.1]}/><meshStandardMaterial color={wall} metalness={.32} roughness={.44}/></mesh>
    <mesh position={[0, 1, 0]}><boxGeometry args={[3.08, .045, 2.08]}/><meshStandardMaterial color="#435965" metalness={.45} roughness={.36}/></mesh>
    <mesh position={[0, .91, 1.055]}><boxGeometry args={[2.86, .038, .015]}/><meshBasicMaterial color={accent}/></mesh>
    <group position={[0, 1.39, 0]} scale={1.18}>
      <StationArtifact type={type} accent={accent} reduced={reduced}/>
    </group>
    <MuseumSign at={[0, 2.66, -.73]} width={3.05}
      lines={[String(number + 1).padStart(2, '0') + ' / ' + station.name, 'Interactive display']} accent={accent}/>
  </group>
}

export default function DepartmentStations({ i, reduced, talk, inspect, active }) {
  const { accent } = themes[i]
  return <group rotation={[0, -angles[i], 0]}>
    <MuseumSign at={[0, 4.4, -17]} width={6} lines={[departmentNames[i], '2006–2046']} accent={accent}/>
    {stationSets[i].slice(1, 9).map((station, j) =>
      <DisplayStation key={station.name} world={i} number={j + 1} station={station} reduced={reduced} inspect={inspect}/>)}
    {npcSets[i].map((npc, id) =>
      <StationNPC key={npc.name} npc={npc} id={id} world={i} reduced={reduced} active={active} talk={talk} accent={accent}/>)}
  </group>
}
