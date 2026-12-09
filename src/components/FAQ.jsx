import { homeFaqs } from '../data/faqs'
import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

export default function FAQ() {
  const spotlight = useSpotlight()

  return (
    <section id="faq" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="COMMON QUESTIONS" title="FAQ" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {homeFaqs.map((faq) => (
          <article
            key={faq.question}
            {...spotlight}
            className="card spotlight-card p-6 transition-colors duration-200 hover:border-accent/35"
          >
            <h3 className="font-display text-base font-semibold text-white sm:text-lg">
              {faq.question}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
