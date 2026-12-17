import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const stages = [
  {
    step: '01',
    title: 'Scope Call',
    note: '15 min walkthrough of workflows and requirements.',
  },
  {
    step: '02',
    title: 'Fixed Spec',
    note: '1-page brief with locked milestones and clear pricing.',
  },
  {
    step: '03',
    title: 'Live Handover',
    note: 'Weekly staging demos and full repository ownership.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section-shell border-t border-surface-border py-10 sm:py-14">
      <Reveal>
        <div className="flex flex-col gap-5 sm:gap-6">
          <SectionHeading eyebrow="HOW IT RUNS" title="Process" />

          <ol className="card grid grid-cols-1 divide-y divide-surface-border/80 overflow-hidden md:grid-cols-3 md:divide-x md:divide-y-0">
            {stages.map((stage) => (
              <li
                key={stage.step}
                className="flex items-start gap-3.5 p-4 transition-colors duration-300 hover:bg-white/[0.015] sm:p-5"
              >
                <span className="mt-0.5 font-display text-xs font-semibold tracking-wider text-accent">
                  {stage.step}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-medium text-white sm:text-base">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                    {stage.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
