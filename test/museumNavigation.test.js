import assert from 'node:assert/strict'
import test from 'node:test'
import {installationPosition,localPoint,entrance,galleryStops,reception,innerRadius,roomWidthAt} from '../src/museumLayout.js'
import {canWalk,findRoute,slide,walkable} from '../src/museumNavigation.js'
test('hub navigation remains inside hub',()=>{const dest={x:10,z:8};const route=findRoute(entrance,dest,-1);assert.ok(route);route.forEach((p,i)=>assert.ok(canWalk(route[i-1]??entrance,p,-1)))})
test('all eight worlds have walkable spawn and routes to rear and sides',()=>{galleryStops.forEach((start,i)=>{assert.ok(walkable(start,i));for(const x of [-5.5,5.5]){const dest=localPoint(i,x,43);const route=findRoute(start,dest,i);assert.ok(route,'world '+i);assert.deepEqual(route.at(-1),dest);route.forEach((p,k)=>assert.ok(canWalk(route[k-1]??start,p,i)))}})})
test('exhibits and major installations blocked',()=>{galleryStops.forEach((start,i)=>{assert.equal(findRoute(start,installationPosition(i),i),null)});assert.equal(findRoute(entrance,reception,-1),null)})
test('central void cannot be crossed',()=>{assert.equal(findRoute(entrance,{x:0,z:0},-1),null)})
test('keyboard movement respects hub boundary',()=>{const p={...entrance};for(let i=0;i<200;i++)slide(p,0,-.2,-1);assert.ok(p.z>innerRadius&&p.z<innerRadius+1);for(let i=0;i<200;i++)slide(p,0,.2,-1);assert.ok(p.z<15.7&&p.z>15)})
test('department walls and world boundaries block movement',()=>{galleryStops.forEach((start,i)=>{assert.equal(canWalk(localPoint(i,roomWidthAt(i,35)-.7,35),localPoint(i,roomWidthAt(i,35)+.7,35),i),false);assert.equal(findRoute(start,entrance,i),null);assert.equal(findRoute(entrance,start,-1),null)})})

import {labZones,labFixtures} from '../src/intelligenceLayout.js'
test('ten lab stations and eight fixture collisions',()=>{assert.equal(labZones.length,10);for(const f of labFixtures)assert.equal(walkable(localPoint(0,f.x,f.r),0),false);for(const z of labZones){const dest=localPoint(0,0,Math.min(44,z.r));if(z.r<36)assert.ok(findRoute(galleryStops[0],dest,0))}})

import {stationSets,npcSets,stationFixtures,stationTarget,npcPost} from '../src/stationData.js'
test('all departments have ten stations, one guide and reachable navigation targets',()=>{assert.equal(stationSets.length,8);stationSets.forEach((zones,i)=>{assert.equal(zones.length,10);assert.equal(npcSets[i].length,1);for(const f of stationFixtures(i))assert.equal(walkable(localPoint(i,f.x,f.r),i),false);zones.forEach((_,j)=>{const p=stationTarget(i,j);assert.ok(findRoute(galleryStops[i],localPoint(i,p.x,p.r),i),'world '+i+' station '+j)})})})

test('station stops are in interaction range and NPC patrols stay in their reserved footprint', () => {
  stationSets.forEach((stations, world) => {
    stations.slice(1, 9).forEach((station, index) => {
      const target = stationTarget(world, index + 1)
      assert.ok(Math.hypot(station.x - target.x, station.r - target.r) < 6)
    })
    for (const npc of npcSets[world]) {
      const post = npcPost(npc)
      for (const offset of npc.rig === 'android' ? [0, -.54, .54] : [0]) {
        assert.equal(walkable(localPoint(world, post.x, post.r + offset), world), false)
      }
    }
  })
})
