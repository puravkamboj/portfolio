import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const journeyArc = [
  {
    period: '2023 – 2026',
    title: 'Foundation, Speaking & Mentoring',
    detail:
      'Chitkara University BCA (CGPA 7.91/10) paired with public speaking training and mentoring students at Chitkara International School — building communication clarity alongside technical depth.',
  },
  {
    period: 'Feb – Jun 2026',
    title: 'International Computer Vision R&D',
    detail:
      'Semester Exchange (CSIE) at National Chung Cheng University, Taiwan under Dr. Pao-Ann Hsiung — curating ~105GB of municipal video and engineering live ~60-stream detection pipelines.',
  },
  {
    period: 'Jul 2026 – Present',
    title: 'Independent Software & Automation Consulting',
    detail:
      'End-to-end ownership of client discovery, stakeholder scoping, system architecture, delivery, and measurable ROI across multi-tenant ERPs, B2B automation, and custom CRMs.',
  },
  {
    period: 'Direction',
    title: 'Engineering × Product & Operations',
    detail:
      'Bridging hands-on engineering execution with product strategy, unit economics, and operations — turning complex technical systems into scalable business outcomes.',
  },
]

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
              I&apos;m a systems engineer and B2B product builder focused on turning fragmented
              operations into resilient software — from multi-tenant ERPs and automation pipelines
              to applied computer vision.
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-neutral-400 sm:text-base">
              I sit at the intersection of engineering, stakeholder discovery, and business
              outcomes: scoping what actually needs to be built, balancing cost and adoption
              constraints, and shipping systems teams use every day.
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

        <div className="card mt-8 p-5 sm:mt-10 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Track Record &amp; Operating Focus
            </h3>
            <span className="text-xs text-neutral-500">
              Engineering depth · Global R&amp;D · Commercial ownership
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {journeyArc.map((step) => (
              <div
                key={step.title}
                className="rounded-xl border border-surface-border/75 bg-surface/65 p-4"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent/90">
                  {step.period}
                </p>
                <h4 className="mt-1 font-display text-sm font-semibold text-white sm:text-[15px]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-300 sm:text-[13px]">
                  {step.detail}
                </p>
              </div>
            ))}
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
