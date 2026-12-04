import test from 'node:test'
import assert from 'node:assert/strict'
import {rooms} from '../src/exhibits.js'
import {addUnique,unlock,initialProgress,questions,memories} from '../src/visitorProgress.js'
test('progress does not duplicate stamps',()=>assert.deepEqual(addUnique([0,1],1),[0,1]))
test('vault requires every fragment and gallery',()=>{const all=rooms.map((_,i)=>i);assert.equal(unlock(initialProgress),false);assert.equal(unlock({visited:all,fragments:all.slice(0,-1)}),false);assert.equal(unlock({visited:all,fragments:all}),true)})
test('quiz and memories cover all eight galleries',()=>{assert.equal(rooms.length,8);assert.equal(questions.length,rooms.length);assert.equal(memories.length,rooms.length);questions.forEach(q=>assert.ok(q[1][q[2]]))})
