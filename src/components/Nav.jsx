import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'
import { navigateTo, normalizePath } from '../utils/router'

const links = [
  { href: '/#projects', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const scrollToAnchor = useSmoothAnchor(-64)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const closeMenu = () => setOpen(false)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', closeMenu)
    window.addEventListener('app:navigate', closeMenu)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', closeMenu)
      window.removeEventListener('app:navigate', closeMenu)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/60 bg-surface/95 md:bg-surface/85 md:backdrop-blur-md">
      <nav className="section-shell flex h-16 items-center justify-between gap-2">
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            e.preventDefault()
            setOpen(false)
            if (normalizePath(window.location.pathname) !== '/') navigateTo('/')
            else scrollToAnchor(e, '#top')
          }}
          className="group inline-flex min-h-[44px] items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/50 bg-surface-card font-display text-xs font-bold tracking-wider text-accent shadow-glow transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:border-accent/80 group-hover:shadow-glow-lg"
          >
            PK
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white transition-colors group-hover:text-accent sm:text-lg">
            Purav Kamboj
          </span>
        </a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => scrollToAnchor(e, link.href)}
                className="group relative text-sm text-neutral-400 transition-colors hover:text-accent"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-gradient transition-transform duration-200 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-neutral-200 transition-colors hover:bg-surface-card hover:text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span
            className={`inline-flex transition-transform duration-200 ease-out ${
              open ? 'rotate-90 scale-95' : 'rotate-0 scale-100'
            }`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </span>
        </button>
      </nav>

      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 bottom-0 top-16 z-40 bg-black/70 transition-opacity duration-200 ease-out md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <div
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full z-50 w-full max-w-full overflow-x-hidden border-b border-surface-border bg-surface shadow-2xl transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <ul className="section-shell flex flex-col gap-1 py-3">
          {links.map((link, idx) => (
            <li
              key={link.href}
              style={{ transitionDelay: open ? `${idx * 35}ms` : '0ms' }}
              className={`transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
              }`}
            >
              <a
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => {
                  setOpen(false)
                  scrollToAnchor(e, link.href)
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:bg-surface-card hover:text-accent active:bg-surface-card"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
