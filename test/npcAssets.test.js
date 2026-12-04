import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

for (const [name, clips] of [
  ['RobotExpressive', ['Idle', 'Walking', 'Wave']],
  ['CesiumMan', []],
]) {
  test(name + ' ships as a self-contained, rigged glTF binary', async () => {
    const data = await readFile(new URL('../public/models/' + name + '.glb', import.meta.url))
    assert.equal(data.toString('ascii', 0, 4), 'glTF')
    assert.equal(data.readUInt32LE(4), 2)
    assert.equal(data.readUInt32LE(8), data.length)
    const document = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)))
    assert.ok(document.skins.some(skin => skin.joints.length > 0))
    assert.ok(document.animations.length)
    assert.ok(document.buffers.every(buffer => !buffer.uri))
    assert.ok((document.images ?? []).every(image => !image.uri))
    for (const clip of clips) assert.ok(document.animations.some(animation => animation.name === clip))
  })
}
