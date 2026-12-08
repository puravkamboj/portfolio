import { useSpotlight } from '../hooks/useSpotlight'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    question: 'Do I own the source code?',
    answer:
      'Yes. Once the project is paid for, you own 100% of the code, database, and repository—no vendor lock-in.',
  },
  {
    question: 'What are the ongoing hosting costs?',
    answer:
      'Most internal tools can run on a ₹500–₹1,500/month cloud server—or locally on your own office PC over Wi-Fi for ₹0/month.',
  },
  {
    question: 'What happens if something breaks after launch?',
    answer:
      'Every build includes 30 days of free bug-fix support after handover. After that, you can opt for an optional monthly maintenance retainer or pay-as-you-go updates.',
  },
  {
    question: 'How do payments work?',
    answer:
      '50% upfront to lock in the scope and start development, and 50% upon live demo approval before final deployment/handover.',
  },
]

export default function FAQ() {
  const spotlight = useSpotlight()

  return (
    <section id="faq" className="section-shell py-16 sm:py-24">
      <SectionHeading eyebrow="COMMON QUESTIONS" title="FAQ" />

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {faqs.map((faq) => (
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
