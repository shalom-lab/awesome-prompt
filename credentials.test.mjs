import test from 'node:test'
import assert from 'node:assert/strict'
import { readCredentials, saveCredentials, forgetCredentials } from './src/credentials.mjs'

test('read injected keys, replace both and clear only the BYOK pair', t => {
  const local = new Map([['gh-awesome-repo', 'owner/repo'], ['gh-awesome-token', 'mock'], ['awesome.locale', 'it']])
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => local.get(key), setItem: (key, value) => local.set(key, value), removeItem: key => local.delete(key)
  } })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  })
  assert.deepEqual(readCredentials(), { repo: 'owner/repo', token: 'mock' })
  saveCredentials('owner/other', 'updated')
  assert.deepEqual(readCredentials(), { repo: 'owner/other', token: 'updated' })
  forgetCredentials()
  assert.deepEqual(readCredentials(), { repo: '', token: '' })
  assert.deepEqual([...local], [['awesome.locale', 'it']])
})
