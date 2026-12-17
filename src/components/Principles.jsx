import { Compass, Layers, ShieldCheck } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const principles = [
  {
    code: '01',
    icon: Compass,
    title: 'Process Clarity First',
    summary:
      'Every project starts by mapping real floor bottlenecks, manual handoffs, and exception cases before writing code.',
    tag: 'Operations Mapping',
  },
  {
    code: '02',
    icon: ShieldCheck,
    title: 'Financial & Audit Discipline',
    summary:
      'Inventory and accounting workflows are structured around double-entry checks, role permissions, and clean export trails.',
    tag: 'Working Capital Control',
  },
  {
    code: '03',
    icon: Layers,
    title: 'Speed to Value',
    summary:
      'Fixed-scope delivery in weeks rather than quarters—deployed on client-owned infrastructure with full code handover.',
    tag: 'Direct Execution',
  },
]

export default function Principles() {
  const spotlight = useSpotlight()

  return (
    <section id="principles" className="section-shell border-t border-surface-border py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="HOW DECISIONS ARE MADE"
          title="Operating Principles"
          description="Software only creates leverage when it tightens underlying unit operations and financial visibility."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {principles.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.code}
                {...spotlight}
                className="card spotlight-card flex h-full flex-col justify-between p-5 transition-[border-color,box-shadow,transform] duration-200 sm:p-6 md:hover:-translate-y-1 md:hover:border-accent/40 md:hover:shadow-glow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon size={18} />
                    </div>
                    <span className="font-display text-xs font-semibold tracking-[0.2em] text-neutral-500">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-medium text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.summary}</p>
                </div>

                <div className="mt-5 border-t border-surface-border/70 pt-3.5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent/90">
                    {item.tag}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
