import { useLenis } from 'lenis/react'

export function useSmoothAnchor(offset = -64) {
  const lenis = useLenis()

  return (e, href) => {
    if (!href.startsWith('#')) return
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 0.9 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
