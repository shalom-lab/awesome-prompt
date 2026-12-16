import test from 'node:test'
import assert from 'node:assert/strict'
import { readSnapshot, removeRecords, changeFavorite, featuredCopy, addFromMarket, publicRecord, organizeRecords, privateRecord } from './src/private.js'

test('private records keep prompt fields and optional favorite metadata', () => {
  const record = { text: 'A', pinned: true, category: '', tags: [] }
  const marked = { ...record, favorite: true, favoriteUpdatedAt: 42 }
  assert.deepEqual(privateRecord(marked), marked)
  assert.throws(() => privateRecord({ ...record, favorite: 'false' }))
  assert.deepEqual(privateRecord({ ...record, extra: 'ignored' }), record)
  assert.deepEqual(privateRecord({ ...record, tags: ['UI', ' Web design ', 'UI'] }).tags, ['UI', 'Web design'])
})

test('single edits allow text while bulk updates only allow category and tags', async t => {
  const source = [
    { text: 'A', category: '', pinned: true, favorite: true, favoriteUpdatedAt: 42, tags: [] },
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
  assert.throws(() => organizeRecords(...args, { text: 'same' }), /format/)
  const single = [...args.slice(0, 3), [0]]
  assert.throws(() => organizeRecords(...single, { text: '  ' }), /format/)
  assert.throws(() => organizeRecords(...single, { favorite: false }), /format/)
  assert.equal(written, undefined)
  const edit = { text: 'updated\n  body', category: 'Office', tags: ['new'] }
  await organizeRecords(...single, edit)
  assert.deepEqual(written, [{ ...source[0], ...edit }, ...source.slice(1)])
  await organizeRecords(...args, { category: 'Work', tags: ['today'] })
  assert.deepEqual(written, source.map((p, i) => i === 2 ? p : { ...p, category: 'Work', tags: ['today'] }))
})

test('market copies preserve private edits, skip duplicates and never write to a public repo', async t => {
  const original = globalThis.fetch
  t.after(() => { globalThis.fetch = original })
  const market = { text: 'A', category: 'Design', tags: ['UI'] }
  const saved = { ...market, category: 'Mine', tags: [], pinned: true, favorite: true, favoriteUpdatedAt: 55 }
  assert.deepEqual(publicRecord({ ...market, pinned: true, favorite: true }), market)
  let isPrivate = true
  let source = [saved]
  const writes = []
  globalThis.fetch = async (url, options) => {
    if (!url.includes('/contents/')) return Response.json({ private: isPrivate })
    if (options.method === 'PUT') {
      const body = JSON.parse(options.body)
      assert.equal(body.sha, source ? 'before' : undefined)
      writes.push(JSON.parse(Buffer.from(body.content, 'base64').toString()))
      return Response.json({ content: { sha: 'after' } })
    }
    if (!source) return new Response(null, { status: 404 })
    return Response.json({ sha: 'before', type: 'file', encoding: 'base64', content: btoa(JSON.stringify(source)) })
  }
  const add = items => addFromMarket('user/data', 'mock', items)
  assert.equal(await add([market]), 0)
  assert.equal(writes.length, 0)
  const other = { ...market, text: 'B' }
  assert.equal(await add([market, other, other]), 1)
  assert.deepEqual(writes[0], [saved, { ...other, pinned: false, favorite: false, favoriteUpdatedAt: 0 }])
  source = null
  assert.equal(await add([market]), 1)
  isPrivate = false
  await assert.rejects(add([market]), /private/)
  assert.equal(writes.length, 2)
})

test('featured downloads use the extension record format with neutral personal state', () => {
  const item = { text: 'A', category: 'Design', tags: ['UI'] }
  const copy = featuredCopy({ ...item, index: 1, publicId: 'abc', pinned: true, favorite: true })
  assert.deepEqual(copy, { ...item, pinned: false, favorite: false, favoriteUpdatedAt: 0 })
  assert.deepEqual(privateRecord(JSON.parse(JSON.stringify(copy))), copy)
})

test('writing one field preserves unknown fields, raw tags, other records and private status', async t => {
  const source = [
    { text: 'one', pinned: true, category: ' Work ', tags: ['x', 'x'], extra: { preserve: true } },
    { text: 'two', pinned: false, futureField: 'preserve' }
  ]
  const original = globalThis.fetch
  t.after(() => { globalThis.fetch = original })
  const writes = []
  globalThis.fetch = async (url, options) => {
    if (!url.includes('/contents/')) return Response.json({ private: true })
    if (options.method === 'PUT') {
      writes.push(JSON.parse(Buffer.from(JSON.parse(options.body).content, 'base64').toString()))
      return Response.json({ content: { sha: 'next' } })
    }
    return Response.json({ type: 'file', encoding: 'base64', sha: 'before',
      content: Buffer.from(JSON.stringify(source)).toString('base64') })
  }
  const repo = ['owner/data', 'mock']
  const args = [...repo, 'before']
  assert.deepEqual((await readSnapshot(...repo)).items, source.map(privateRecord))
  await assert.rejects(organizeRecords(...repo, 'stale', [0], { text: 'no' }), /409/)
  await assert.rejects(removeRecords(...args, [0, 99]), /409/)
  assert.equal(writes.length, 0)
  await organizeRecords(...args, [0], { text: 'edited' })
  assert.deepEqual(writes[0], [{ ...source[0], text: 'edited' }, source[1]])
  await changeFavorite(...args, 0, true, 15)
  assert.deepEqual(writes[1], [{ ...source[0], favorite: true, favoriteUpdatedAt: 15 }, source[1]])
  await removeRecords(...args, [1])
  assert.deepEqual(writes[2], [source[0]])
  source.push({ text: 'broken' })
  await assert.rejects(removeRecords(...args, [0]), /format/)
  assert.equal(writes.length, 3)
})
