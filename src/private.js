export function splitTags(value) {
  return [...new Set(value.split(/\s+/u).filter(Boolean))]
}

export function privateRecord({ text, pinned, favorite, favoriteUpdatedAt, category = '', tags = [] }) {
  if (typeof text !== 'string' || !text.trim() || typeof pinned !== 'boolean' ||
      typeof category !== 'string' || !Array.isArray(tags) || tags.some(t => typeof t !== 'string')) {
    throw new Error('format')
  }
  const mark = {}
  if (favorite !== undefined || favoriteUpdatedAt !== undefined) {
    if (typeof favorite !== 'boolean' || !Number.isSafeInteger(favoriteUpdatedAt ?? 0) || (favoriteUpdatedAt ?? 0) < 0) throw new Error('format')
    Object.assign(mark, { favorite, favoriteUpdatedAt: favoriteUpdatedAt ?? 0 })
  }
  return { text, pinned, ...mark, category: category.trim(), tags: [...new Set(tags.map(t => t.trim()).filter(Boolean))] }
}

export function repositoryName(repo) {
  const match = /^(?:https:\/\/github\.com\/)?([a-z0-9-]+\/[a-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(repo.trim())
  if (!match || /\/\.{1,2}$/.test(match[1])) throw new Error('invalid')
  return match[1]
}

export function publicRecord({ text, category, tags }) {
  if (typeof category !== 'string' || !Array.isArray(tags)) throw new Error('format')
  const item = privateRecord({ text, category, tags, pinned: false })
  return { text: item.text, category: item.category, tags: item.tags }
}

async function readFile(repo, token, signal, allowCreate = false) {
  if (!token.trim()) throw new Error('invalid')
  const base = 'https://api.github.com/repos/' + repositoryName(repo)
  async function get(path) {
    const response = await fetch(base + path, {
      headers: { Authorization: 'Bearer ' + token.trim() },
      redirect: 'error', cache: 'no-store', credentials: 'omit', signal
    })
    if (!response.ok) throw new Error(String(response.status))
    return response.json()
  }
  if ((await get('')).private !== true) throw new Error('private')
  let file
  try {
    file = await get('/contents/easy-prompts-data/prompts.json')
  } catch (error) {
    if (allowCreate && error.message === '404') return { data: [], base }
    throw error
  }
  if (!file.sha || file.encoding !== 'base64' || file.type !== 'file') throw new Error('format')
  const bytes = Uint8Array.from(atob(file.content), c => c.charCodeAt(0))
  const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  if (!Array.isArray(data)) throw new Error('format')
  const records = data.map(privateRecord)
  return { data: allowCreate ? data : records, sha: file.sha, base }
}

export async function readSnapshot(repo, token, signal) {
  const { data, sha } = await readFile(repo, token, signal)
  return { items: data, sha }
}

export function removeRecords(repo, token, expectedSha, indexes) {
  return changeRecords(repo, token, expectedSha, indexes, null)
}

export function organizeRecords(repo, token, expectedSha, indexes, patch) {
  const fields = Object.keys(patch || {})
  if (!fields.length || fields.some(k => k !== 'tags' && k !== 'category')) throw new Error('format')
  return changeRecords(repo, token, expectedSha, indexes, patch)
}

export function changeFavorite(repo, token, sha, index, favorite, timestamp) {
  return changeRecords(repo, token, sha, [index], { favorite, favoriteUpdatedAt: timestamp })
}

async function changeRecords(repo, token, expectedSha, indexes, patch) {
  const signal = AbortSignal.timeout(25000)
  const { data, sha, base } = await readFile(repo, token, signal)
  const selected = new Set(indexes)
  if (!selected.size || expectedSha !== sha ||
      [...selected].some(i => !Number.isInteger(i) || !data[i])) throw new Error('409')
  const kept = patch ? data.map((item, i) => {
    if (!selected.has(i)) return item
    return privateRecord({ ...item, ...patch })
  }) : data.filter((_, i) => !selected.has(i))
  return writeRecords(base, token, signal, sha, kept, patch ? 'Update prompt metadata' : 'Remove selected prompts')
}

export async function addFromMarket(repo, token, items) {
  const signal = AbortSignal.timeout(25000)
  const { data, sha, base } = await readFile(repo, token, signal, true)
  const seen = new Set(data.map(item => item.text))
  const original = data.length
  for (const item of items) {
    const record = publicRecord(item)
    if (seen.has(record.text)) continue
    seen.add(record.text)
    data.push(privateRecord({ ...record, pinned: false, favorite: false }))
  }
  const added = data.length - original
  if (added) await writeRecords(base, token, signal, sha, data, 'Add prompts from the public catalog')
  return added
}

async function writeRecords(base, token, signal, sha, kept, message) {
  const bytes = new TextEncoder().encode(JSON.stringify(kept, null, 2) + '\n')
  if (bytes.length > 1000000) throw new Error('format')
  const response = await fetch(base + '/contents/easy-prompts-data/prompts.json', {
    method: 'PUT', credentials: 'omit', redirect: 'error', signal,
    headers: { Authorization: 'Bearer ' + token.trim(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ sha, message, content: btoa(Array.from(bytes, b => String.fromCharCode(b)).join('')) })
  })
  if (!response.ok) throw new Error(String(response.status))
  return (await response.json()).content.sha
}
