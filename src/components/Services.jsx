import { ArrowUpRight, Boxes, Building2, Code2 } from 'lucide-react'
import { serviceLandingData } from '../data/services'
import { useSpotlight } from '../hooks/useSpotlight'
import { navigateTo } from '../utils/router'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = { Boxes, Building2, Code2 }

export default function Services() {
  const spotlight = useSpotlight()

  return (
    <section id="services" className="section-shell border-t border-surface-border py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="CAPABILITIES"
          title="Services"
          description="Fixed-scope software built around inventory, billing, and multi-team workflows."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceLandingData.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Code2
            const spanLastOnTablet = idx === serviceLandingData.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
            return (
              <article
                key={service.slug}
                {...spotlight}
                className={`card spotlight-card flex h-full flex-col justify-between p-5 transition-[border-color,box-shadow,transform] duration-200 sm:p-6 md:hover:-translate-y-1 md:hover:border-accent/40 md:hover:shadow-glow-lg ${spanLastOnTablet}`}
              >
                <div>
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent sm:mb-4">
                    <Icon size={20} />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white">
                    {service.cardTitle}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                    {service.cardSummary || service.cardDescription}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-surface-border pt-3.5">
                  <p className="text-xs font-medium tracking-wide text-accent">{service.cardAnchor}</p>
                  <a
                    href={service.path}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                      e.preventDefault()
                      navigateTo(service.path)
                    }}
                    className="-mr-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-medium text-neutral-300 transition-colors hover:text-accent"
                  >
                    Details
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
