const repoKey = 'gh-awesome-repo'
const tokenKey = 'gh-awesome-token'

export function readCredentials() {
  try {
    return {
      repo: localStorage.getItem(repoKey)?.trim() || '',
      token: localStorage.getItem(tokenKey)?.trim() || ''
    }
  } catch {
    return { repo: '', token: '' }
  }
}

export function saveCredentials(repo, token) {
  // Avoid pairing a previous token with a different repository after a failed write.
  localStorage.removeItem(tokenKey)
  localStorage.setItem(repoKey, repo)
  localStorage.setItem(tokenKey, token)
}

export function forgetCredentials() {
  localStorage.removeItem(tokenKey)
  localStorage.removeItem(repoKey)
}
