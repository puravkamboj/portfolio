import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const stackRows = [
  {
    category: 'Backend & Data',
    items: ['Python', 'Django', 'FastAPI', 'Node.js / Express', 'PostgreSQL', 'MySQL'],
  },
  {
    category: 'Frontend & Web',
    items: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap 5'],
  },
  {
    category: 'Integrations & Reporting',
    items: ['WhatsApp Cloud API', 'Tally XML', 'ReportLab PDF', 'OpenPyXL', 'REST Webhooks'],
  },
  {
    category: 'Applied AI & Infra',
    items: ['YOLOv8', 'OpenCV', 'MediaMTX', 'Ollama (Local VLMs)', 'Linux', 'Git / GitHub'],
  },
]

export default function Skills() {
  const spotlight = useSpotlight()

  return (
    <section id="skills" className="section-shell border-t border-surface-border py-12 sm:py-16">
      <Reveal>
        <SectionHeading eyebrow="CORE STACK" title="Technical Architecture" />

        <div
          {...spotlight}
          className="card spotlight-card mt-7 divide-y divide-surface-border/80 overflow-hidden sm:mt-9"
        >
          {stackRows.map((row) => (
            <div
              key={row.category}
              className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-[190px_minmax(0,1fr)] sm:items-center sm:gap-4 sm:px-6 sm:py-4"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {row.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {row.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-surface-border bg-surface px-2.5 py-1 text-xs text-neutral-200 transition-colors duration-200 md:hover:border-accent/45 md:hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
