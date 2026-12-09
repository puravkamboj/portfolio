import { useLenis } from 'lenis/react'
import { navigateTo, normalizePath } from '../utils/router'

export function useSmoothAnchor(offset = -64) {
  const lenis = useLenis()

  return (e, href) => {
    const hash = href.includes('#') ? `#${href.split('#')[1]}` : ''
    if (!hash) return

    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== '/') {
      e.preventDefault()
      navigateTo(`/${hash}`)
      return
    }

    const target = document.querySelector(hash)
    if (!target) return
    e.preventDefault()

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 0.9 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
