import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { homeFaqs } from '../data/faqs'
import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SmoothCollapse from './SmoothCollapse'

export default function FAQ() {
  const spotlight = useSpotlight()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="section-shell border-t border-surface-border py-10 sm:py-16">
      <Reveal>
        <SectionHeading eyebrow="COMMON QUESTIONS" title="FAQ" />

        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-2">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <article
                key={faq.question}
                {...spotlight}
                className="card spotlight-card p-4 transition-[border-color,box-shadow] duration-300 sm:p-5 md:hover:border-accent/35 md:hover:shadow-glow"
              >
                <h3 className="hidden font-display text-base font-semibold text-white md:block md:text-lg">
                  {faq.question}
                </h3>

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left md:hidden"
                >
                  <h3 className="font-display text-base font-semibold text-white">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-neutral-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>
                <SmoothCollapse open={isOpen} innerClassName="pt-2.5">
                  <p className="text-sm leading-relaxed text-neutral-300">{faq.answer}</p>
                </SmoothCollapse>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
