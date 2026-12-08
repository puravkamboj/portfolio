import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

const groups = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'C', 'C++', 'Java'] },
  { label: 'Backend', items: ['Django', 'Node.js / Express'] },
  { label: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'Firebase'] },
  { label: 'Computer Vision / ML', items: ['YOLOv8', 'OpenCV', 'NumPy', 'Ollama (local LLMs)'] },
  { label: 'Cloud & DevOps', items: ['Git / GitHub', 'Linux'] },
]

export default function Skills() {
  const spotlight = useSpotlight()

  return (
    <section id="skills" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="Toolbox" title="Skills" />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.label}
            {...spotlight}
            className="card spotlight-card p-5 transition-colors duration-200 hover:border-accent/30"
          >
            <h3 className="text-sm font-medium uppercase tracking-wide text-accent">
              {group.label}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-surface-border bg-surface px-2.5 py-1 text-xs text-neutral-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-glow"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
