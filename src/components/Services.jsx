import { Boxes, Building2, Code2 } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

const services = [
  {
    icon: Boxes,
    title: 'Custom ERPs & Business Automation',
    description:
      'End-to-end inventory, procurement, and billing systems tailored for SMBs. Includes GST PDF/Excel invoicing, Tally Prime XML export, and automated WhatsApp Cloud API dispatch.',
    anchor: 'Starting at ₹25,000 | Delivered in 2–4 weeks',
  },
  {
    icon: Building2,
    title: 'Internal Tools & Custom CRMs',
    description:
      'Replace messy spreadsheets with fast, role-based web portals. Built with Django or Node.js for lead tracking, staff dashboards, and secure multi-user workflows.',
    anchor: 'Starting at ₹20,000 / $500 | Delivered in 2–3 weeks',
  },
  {
    icon: Code2,
    title: 'Backend Partner for Agencies',
    description:
      'Reliable white-label backend and API development for Webflow, Shopify, and marketing agencies that need custom client portals or automated reporting dashboards.',
    anchor: 'Fixed-scope or monthly retainer | Fast turnaround',
  },
]

export default function Services() {
  const spotlight = useSpotlight()

  return (
    <section id="services" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="WHAT I BUILD" title="Services" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            {...spotlight}
            className="card spotlight-card flex flex-col p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-lg"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
              <service.icon size={20} />
            </div>

            <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">
              {service.description}
            </p>

            <div className="mt-5 border-t border-surface-border pt-4">
              <p className="text-xs font-medium tracking-wide text-accent">{service.anchor}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
