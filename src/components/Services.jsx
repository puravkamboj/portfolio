import { ArrowUpRight, Boxes, Building2, Code2 } from 'lucide-react'
import { serviceLandingData } from '../data/services'
import { useSpotlight } from '../hooks/useSpotlight'
import { navigateTo } from '../utils/router'
import SectionHeading from './SectionHeading'

const iconMap = { Boxes, Building2, Code2 }

export default function Services() {
  const spotlight = useSpotlight()

  return (
    <section id="services" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="WHAT I BUILD" title="Services" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {serviceLandingData.map((service) => {
          const Icon = iconMap[service.iconName] || Code2
          return (
            <article
              key={service.slug}
              {...spotlight}
              className="card spotlight-card flex flex-col p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-lg"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Icon size={20} />
              </div>

              <h3 className="font-display text-lg font-semibold text-white">{service.cardTitle}</h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">
                {service.cardDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-surface-border pt-4">
                <p className="text-xs font-medium tracking-wide text-accent">{service.cardAnchor}</p>
                <a
                  href={service.path}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    e.preventDefault()
                    navigateTo(service.path)
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-300 transition-colors hover:text-accent"
                >
                  Details
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
