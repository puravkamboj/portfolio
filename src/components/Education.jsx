import { useState } from 'react'
import { Award, ChevronDown, GraduationCap } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SmoothCollapse from './SmoothCollapse'

const education = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Chitkara University, Rajpura, Punjab',
    meta: 'CGPA 7.91/10 · 2023 – 2026',
  },
  {
    title: 'Semester Exchange (CSIE)',
    place: 'National Chung Cheng University, Taiwan',
    meta: 'Feb – Jun 2026',
  },
]

const certifications = [
  'Introduction to Generative AI (Google Cloud)',
  'Introduction to Large Language Models (Google Cloud)',
  'Android Development (ThinkNext Institute, Mohali)',
  'Public Speaking (Chitkara University)',
]

export default function Education() {
  const spotlight = useSpotlight()
  const [certsOpen, setCertsOpen] = useState(false)

  return (
    <section id="education" className="section-shell border-t border-surface-border py-10 sm:py-16">
      <Reveal>
        <SectionHeading eyebrow="CREDENTIALS" title="Education &amp; Certifications" />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
          <div
            {...spotlight}
            className="card spotlight-card p-5 transition-[border-color,box-shadow] duration-300 md:hover:border-accent/35 md:hover:shadow-glow"
          >
            <div className="mb-4 flex items-center gap-2 text-accent">
              <GraduationCap size={18} />
              <h3 className="text-sm font-medium uppercase tracking-wide">Education</h3>
            </div>
            <ul className="space-y-4 sm:space-y-5">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-sm text-neutral-300">{item.place}</p>
                  <p className="text-xs text-neutral-400">{item.meta}</p>
                </li>
              ))}
            </ul>
          </div>

          <div
            {...spotlight}
            className="card spotlight-card p-5 transition-[border-color,box-shadow] duration-300 md:hover:border-accent/35 md:hover:shadow-glow"
          >
            <div className="mb-4 hidden items-center gap-2 text-accent md:flex">
              <Award size={18} />
              <h3 className="text-sm font-medium uppercase tracking-wide">Certifications</h3>
            </div>

            <button
              type="button"
              onClick={() => setCertsOpen((v) => !v)}
              aria-expanded={certsOpen}
              className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left text-accent md:hidden"
            >
              <span className="flex items-center gap-2">
                <Award size={18} />
                <h3 className="text-sm font-medium uppercase tracking-wide">
                  Certifications
                  <span className="ml-1.5 text-xs text-neutral-400">
                    ({certifications.length})
                  </span>
                </h3>
              </span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-neutral-400 transition-transform duration-200 ${
                  certsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <SmoothCollapse open={certsOpen} innerClassName="pt-4 md:pt-0">
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex gap-2 text-sm text-neutral-200">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {cert}
                  </li>
                ))}
              </ul>
            </SmoothCollapse>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
