import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const stackGroups = [
  { label: 'Backend', items: ['Python', 'Django', 'FastAPI', 'Node.js', 'PostgreSQL', 'MySQL'] },
  { label: 'Frontend', items: ['React', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Bootstrap 5'] },
  { label: 'Workflows & AI', items: ['WhatsApp Cloud API', 'Tally XML', 'YOLOv8', 'OpenCV', 'MediaMTX', 'Linux'] },
]

export default function About() {
  return (
    <section id="about" className="section-shell overflow-x-clip border-t border-surface-border py-10 sm:py-16">
      <Reveal>
        <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-[minmax(0,1fr)_200px] lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0">
            <SectionHeading eyebrow="BACKGROUND" title="About" />

            <p className="mt-5 text-base leading-relaxed text-neutral-200 sm:mt-6 sm:text-lg">
              I&apos;m a software developer focused on internal tools, custom web applications, and
              computer vision systems — turning messy everyday workflows into reliable software.
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-neutral-400 sm:text-base">
              My work ranges from building a multi-tenant ERP and billing system for Indian teams
              to multi-stream computer vision research completed during a semester exchange at
              National Chung Cheng University in Taiwan.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[180px] sm:max-w-[210px] md:mx-0 lg:max-w-[230px]">
            <div className="pointer-events-none absolute -bottom-2.5 -left-2.5 -z-10 aspect-square w-full rounded-2xl bg-accent-gradient sm:-bottom-3.5 sm:-left-3.5" />
            <div className="group relative overflow-hidden rounded-2xl p-[2px]">
              <div className="absolute inset-0 bg-accent-gradient opacity-80 sm:inset-[-30%] sm:animate-spin-slow sm:opacity-70 sm:blur-[2px] sm:group-hover:opacity-100" />
              <div className="card relative overflow-hidden">
                <img
                  src="/images/profile.jpg"
                  alt="Purav Kamboj portrait"
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 divide-y divide-surface-border/70 border-y border-surface-border/70 sm:mt-10">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center sm:gap-4"
            >
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-400">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-surface-card px-2.5 py-1 text-xs text-neutral-300"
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
