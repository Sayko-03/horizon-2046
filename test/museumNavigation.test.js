import assert from 'node:assert/strict'
import test from 'node:test'
import { displayBases, entrance, galleryStops, reception, innerRadius, outerRadius } from '../src/museumLayout.js'
import { canWalk, findRoute, slide } from '../src/museumNavigation.js'
test('all nine stops connect with collision-safe paths',()=>{for(const from of [entrance,...galleryStops])for(const to of [entrance,...galleryStops]){const route=findRoute(from,to);assert.ok(route);assert.deepEqual(route.at(-1),to);route.forEach((p,i)=>assert.ok(canWalk(route[i-1]??from,p)))}})
test('off-grid destination retained',()=>{const dest={x:12.17,z:8.19};assert.deepEqual(findRoute(entrance,dest)?.at(-1),dest)})
test('furniture blocked',()=>{for(const p of [reception,...displayBases])assert.equal(findRoute(entrance,p),null)})
test('central void cannot be crossed',()=>{assert.equal(canWalk({x:0,z:15},{x:0,z:-15}),false);assert.equal(findRoute(entrance,{x:0,z:0}),null)})
test('keyboard movement respects inner and outer boundaries',()=>{const p={...entrance};for(let i=0;i<200;i++)slide(p,0,-.2);assert.ok(p.z>innerRadius&&p.z<innerRadius+1);for(let i=0;i<200;i++)slide(p,0,.2);assert.ok(p.z<outerRadius&&p.z>outerRadius-1)})

test('room wall blocks direct movement while doorway allows entry',async()=>{const {localPoint}=await import('../src/museumLayout.js');for(let i=0;i<8;i++){assert.equal(canWalk(localPoint(i,0,14),localPoint(i,0,19)),true);assert.equal(canWalk(localPoint(i,4,14),localPoint(i,4,19)),false);assert.equal(canWalk(localPoint(i,5,23),localPoint(i,7,23)),false)}})
