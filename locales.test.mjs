import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'

const directory = new URL('./src/locales/', import.meta.url)
const read = name => JSON.parse(readFileSync(new URL(name, directory), 'utf8'))
function signature(dictionary) {
  return Object.fromEntries(Object.entries(dictionary).map(([group, values]) => [
    group, Object.fromEntries(Object.entries(values).map(([key, text]) => {
      assert.ok(text.trim(), group + '.' + key)
      return [key, text.match(/{[^}]+}/g) || []]
    }))
  ]))
}

test('all eleven locales provide matching strings and placeholders', () => {
  const files = readdirSync(directory).filter(file => file.endsWith('.json'))
  assert.equal(files.length, 11)
  const expected = signature(read('en.json'))
  for (const file of files) assert.deepEqual(signature(read(file)), expected, file)
})
