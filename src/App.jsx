import { lazy, Suspense, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ProjectsGrid from './components/ProjectsGrid'
import Process from './components/Process'
import About from './components/About'
import Education from './components/Education'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Aurora from './components/Aurora'
import DetailPage from './components/DetailPage'
import { resolveSeoRoute } from './data/seoRoutes'
import { navigateTo, normalizePath } from './utils/router'

const DesktopScrollEffects = lazy(() => import('./components/DesktopScrollEffects'))

export default function App({ initialPath }) {
  const [pathname, setPathname] = useState(() => {
    if (initialPath) return normalizePath(initialPath)
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname)
    return '/'
  })
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const syncPath = (hash = '') => {
      const next = normalizePath(window.location.pathname)
      setPathname(next)
      if (hash) {
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    const onPopState = () => syncPath(window.location.hash.replace('#', ''))
    const onAppNav = (e) => syncPath(e.detail?.hash || '')

    window.addEventListener('popstate', onPopState)
    window.addEventListener('app:navigate', onAppNav)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('app:navigate', onAppNav)
    }
  }, [])

  const route = resolveSeoRoute(pathname)

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.title = route.meta.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', route.meta.description)
    const canonEl = document.querySelector('link[rel="canonical"]')
    if (canonEl) canonEl.setAttribute('href', route.meta.canonical)
  }, [route])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-surface">
      <Aurora />
      <div className="grain" />
      {isDesktop && (
        <Suspense fallback={null}>
          <DesktopScrollEffects />
        </Suspense>
      )}
      <div className="relative z-10">
        <Nav />
        <main>
          {route.type === 'home' ? (
            <>
              <Hero />
              <ProjectsGrid />
              <Process />
              <About />
              <Education />
              <FAQ />
              <Contact />
            </>
          ) : route.type === 'not-found' ? (
            <>
              <section className="section-shell flex min-h-[55vh] flex-col items-start justify-center py-16">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
                  404 · Not Found
                </p>
                <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                  That page doesn&apos;t exist.
                </h1>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
                  The link may have moved or been mistyped. You can head back to the homepage or
                  reach out directly below.
                </p>
                <a
                  href="/"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    e.preventDefault()
                    navigateTo('/')
                  }}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent-gradient px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 hover:shadow-glow-lg"
                >
                  Back to Home
                </a>
              </section>
              <Contact />
            </>
          ) : (
            <>
              <DetailPage route={route} />
              <Contact />
            </>
          )}
        </main>
      </div>
    </div>
  )
}
