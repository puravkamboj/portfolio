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

export default function App() {
  return (
    <ReactLenis
      root
      options={{
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      }}
    >
      <div className="relative min-h-screen bg-surface">
        <Aurora />
        <div className="grain" />
        <ScrollProgress />
        <div className="relative z-10">
          <Nav />
          <main>
            <Hero />
            <Services />
            <Process />
            <ProjectsGrid />
            <About />
            <Skills />
            <Education />
            <FAQ />
            <Contact />
          </main>
        </div>
      </div>
    </ReactLenis>
  )
}
