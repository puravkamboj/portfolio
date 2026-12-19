import { ArrowUpRight } from 'lucide-react'
import { serviceLandingData } from '../data/services'
import { navigateTo } from '../utils/router'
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
    note: 'Scoped via 1-page spec after a 15-min call — milestones and fixed price locked privately.',
  },
  {
    step: '03',
    title: 'Live Handover',
    note: '100% source code ownership plus 30 days free post-launch bug-fix support.',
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

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400">
            <span className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
              Dedicated scopes:
            </span>
            {serviceLandingData.map((s) => (
              <a
                key={s.slug}
                href={s.path}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  navigateTo(s.path)
                }}
                className="inline-flex min-h-[44px] items-center gap-1 text-neutral-300 transition-colors hover:text-accent"
              >
                <span>{s.cardTitle}</span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
