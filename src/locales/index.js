export const languages = {
  zh: '简体中文', 'zh-Hant': '繁體中文', en: 'English', ja: '日本語', ko: '한국어', fr: 'Français',
  de: 'Deutsch', es: 'Español', pt: 'Português', ru: 'Русский', it: 'Italiano'
}

const files = import.meta.glob('./*.json', { eager: true, import: 'default' })
export const messages = Object.fromEntries(
  Object.keys(languages).map(code => [code, files['./' + code + '.json']])
)

export function preferredLanguage() {
  try {
    const saved = localStorage.getItem('awesome.locale')
    if (Object.hasOwn(languages, saved)) return saved
  } catch { /* Storage may be disabled. */ }
  for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const [code, ...parts] = locale.toLowerCase().split('-')
    if (code === 'zh' && !parts.includes('hans') &&
        parts.some(part => ['hant', 'tw', 'hk', 'mo'].includes(part))) return 'zh-Hant'
    if (Object.hasOwn(languages, code)) return code
  }
  return 'en'
}
