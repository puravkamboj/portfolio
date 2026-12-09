import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'
import { navigateTo, normalizePath } from '../utils/router'

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'Process' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const scrollToAnchor = useSmoothAnchor(-64)

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/60 bg-surface/80 backdrop-blur">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            e.preventDefault()
            if (normalizePath(window.location.pathname) !== '/') navigateTo('/')
            else scrollToAnchor(e, '#top')
          }}
          className="text-gradient font-display text-lg font-semibold tracking-tight"
        >
          Purav Kamboj
        </a>

        <ul className="hidden items-center gap-8 md:flex">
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
          className="text-neutral-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="section-shell flex flex-col gap-1 border-t border-surface-border/60 pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  setOpen(false)
                  scrollToAnchor(e, link.href)
                }}
                className="block rounded-lg px-2 py-3 text-sm text-neutral-300 hover:bg-surface-card hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
