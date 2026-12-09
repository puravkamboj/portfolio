import { useEffect, useState } from 'react'
import { ReactLenis } from 'lenis/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import ProjectsGrid from './components/ProjectsGrid'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Aurora from './components/Aurora'
import ScrollProgress from './components/ScrollProgress'
import DetailPage from './components/DetailPage'
import { resolveSeoRoute } from './data/seoRoutes'
import { normalizePath } from './utils/router'

function ScrollShell({ children }) {
  if (typeof window === 'undefined') {
    return <>{children}</>
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}

export default function App({ initialPath }) {
  const [pathname, setPathname] = useState(() => {
    if (initialPath) return normalizePath(initialPath)
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname)
    return '/'
  })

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
    <ScrollShell>
      <div className="relative min-h-screen bg-surface">
        <Aurora />
        <div className="grain" />
        <ScrollProgress />
        <div className="relative z-10">
          <Nav />
          <main>
            {route.type === 'home' ? (
              <>
                <Hero />
                <Services />
                <Process />
                <ProjectsGrid />
                <About />
                <Skills />
                <Education />
                <FAQ />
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
    </ScrollShell>
  )
}
