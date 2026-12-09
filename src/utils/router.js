export function normalizePath(rawPath = '/') {
  const clean = String(rawPath).split('?')[0].split('#')[0].replace(/\/index\.html$/, '')
  if (!clean || clean === '/') return '/'
  return clean.endsWith('/') ? clean : `${clean}/`
}

export function navigateTo(to) {
  if (typeof window === 'undefined') return
  const [pathPart, hashPart] = String(to).split('#')
  const targetPath = normalizePath(pathPart || '/')
  const currentPath = normalizePath(window.location.pathname)
  const nextUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath

  if (targetPath !== currentPath) {
    window.history.pushState({}, '', nextUrl)
    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { path: targetPath, hash: hashPart || '' } }))
  } else if (hashPart) {
    const el = document.getElementById(hashPart)
    el?.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
