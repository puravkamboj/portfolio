import { Award, GraduationCap } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

const education = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Chitkara University, Rajpura, Punjab',
    meta: 'CGPA 8.21/10 · Expected 2026',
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

  return (
    <section id="education" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="Background" title="Education & Certifications" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div
          {...spotlight}
          className="card spotlight-card p-6 transition-colors duration-200 hover:border-accent/30"
        >
          <div className="mb-4 flex items-center gap-2 text-accent">
            <GraduationCap size={18} />
            <h3 className="text-sm font-medium uppercase tracking-wide">Education</h3>
          </div>
          <ul className="space-y-5">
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
          className="card spotlight-card p-6 transition-colors duration-200 hover:border-accent/30"
        >
          <div className="mb-4 flex items-center gap-2 text-accent">
            <Award size={18} />
            <h3 className="text-sm font-medium uppercase tracking-wide">Certifications</h3>
          </div>
          <ul className="space-y-3">
            {certifications.map((cert) => (
              <li key={cert} className="flex gap-2 text-sm text-neutral-200">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
