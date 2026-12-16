import test from 'node:test'
import assert from 'node:assert/strict'
import { organizeRecords, privateRecord } from './src/private.js'

test('private records keep prompt fields and optional favorite metadata', () => {
  const record = { text: 'A', pinned: true, category: '', tags: [] }
  const marked = { ...record, favorite: true, favoriteUpdatedAt: 42 }
  assert.deepEqual(privateRecord(marked), marked)
  assert.throws(() => privateRecord({ ...record, favorite: 'false' }))
  assert.deepEqual(privateRecord({ ...record, extra: 'ignored' }), record)
  assert.deepEqual(privateRecord({ ...record, tags: ['UI', ' Web design ', 'UI'] }).tags, ['UI', 'Web design'])
})

test('only category and tags are writable when organizing private prompts', async t => {
  const source = [
    { text: 'A', category: '', pinned: true, tags: [] },
    { text: 'B', category: '', pinned: false, tags: [] },
    { text: 'C', category: '', tags: [], pinned: true }
  ]
  let written
  const original = globalThis.fetch
  t.after(() => { globalThis.fetch = original })
  globalThis.fetch = async (url, options) => {
    if (!url.includes('/contents/')) return Response.json({ private: true })
    if (options.method === 'PUT') {
      const body = JSON.parse(options.body)
      assert.equal(body.sha, 'before')
      written = JSON.parse(Buffer.from(body.content, 'base64').toString())
      return Response.json({ content: { sha: 'after' } })
    }
    return Response.json({ type: 'file', encoding: 'base64', sha: 'before',
      content: Buffer.from(JSON.stringify(source)).toString('base64') })
  }
  const args = ['user/repo', 'mock', 'before', [0, 1]]
  assert.throws(() => organizeRecords(...args, { category: 'x', pinned: false }), /format/)
  assert.equal(written, undefined)
  await organizeRecords(...args, { category: 'Work', tags: ['today'] })
  assert.deepEqual(written, source.map((p, i) => i === 2 ? p : { ...p, category: 'Work', tags: ['today'] }))
})
