import test from 'node:test'
import assert from 'node:assert/strict'
import {addUnique,unlock,initialProgress,questions} from '../src/visitorProgress.js'
test('progress does not duplicate stamps',()=>assert.deepEqual(addUnique([0,1],1),[0,1]))
test('vault requires every fragment and gallery',()=>{assert.equal(unlock(initialProgress),false);assert.equal(unlock({visited:[0,1,2,3,4],fragments:[0,1,2,3]}),false);assert.equal(unlock({visited:[0,1,2,3,4],fragments:[0,1,2,3,4]}),true)})
test('quiz has a valid answer for each gallery',()=>{assert.equal(questions.length,5);questions.forEach(q=>assert.ok(q[1][q[2]]))})
