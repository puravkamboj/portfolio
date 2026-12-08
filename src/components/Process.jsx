import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

const steps = [
  {
    number: '01',
    title: '15-Min Scope Call',
    description:
      'We walk through your current workflow, Excel sheets, or client requirements on WhatsApp or Google Meet.',
  },
  {
    number: '02',
    title: 'Fixed-Price 1-Page Spec',
    description:
      'You get a clear breakdown of screens, roles, timeline, and a fixed price. Work starts on a 50% deposit.',
  },
  {
    number: '03',
    title: 'Live Demo & Handover',
    description:
      'I build, test, and deploy your system (local PC or cloud), train your team, and hand over 100% of the source code.',
  },
]

export default function Process() {
  const spotlight = useSpotlight()

  return (
    <section id="process" className="section-shell py-14 sm:py-20">
      <SectionHeading eyebrow="PROCESS" title="How We Work Together" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.number}
            {...spotlight}
            className="card spotlight-card flex flex-col p-6 transition-[border-color,box-shadow] duration-200 hover:border-accent/35 hover:shadow-glow"
          >
            <span className="font-display text-2xl font-semibold text-accent">{step.number}.</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
