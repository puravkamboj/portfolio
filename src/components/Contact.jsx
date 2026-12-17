import { FileText, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const WHATSAPP_URL = 'https://wa.me/918199940090'

const secondaryLinks = [
  {
    label: 'purav@puravkamboj.com',
    href: 'mailto:purav@puravkamboj.com',
    icon: Mail,
  },
  {
    label: '+91 8199940090',
    href: 'tel:+918199940090',
    icon: Phone,
  },
  {
    label: 'linkedin.com/in/puravkamboj',
    href: 'https://linkedin.com/in/puravkamboj',
    icon: Linkedin,
  },
]

export default function Contact() {
  const spotlight = useSpotlight()

  return (
    <section id="contact" className="section-shell border-t border-surface-border pb-12 pt-10 sm:py-16">
      <Reveal>
        <div
          {...spotlight}
          className="card spotlight-card relative flex flex-col items-start gap-5 overflow-hidden p-5 sm:p-8"
        >
        <div className="pointer-events-none absolute -right-16 -top-16 hidden h-56 w-56 rounded-full bg-accent/10 blur-3xl sm:block" />
        <div>
          <SectionHeading eyebrow="CONTACT" title="Get in Touch" />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Working on a custom tool, internal workflow, or web project? Reach out directly on
            WhatsApp or email — I&apos;ll get back to you personally.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-shine inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-6 py-2.5 text-sm font-semibold text-black transition-[background-position,transform] duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg sm:min-h-[44px] sm:w-auto"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>

          {secondaryLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-surface-border px-4 py-2.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto sm:justify-start"
            >
              <link.icon size={15} className="shrink-0" />
              <span className="truncate">{link.label}</span>
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-surface-border px-4 py-2.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto sm:justify-start"
          >
            <FileText size={15} className="shrink-0" />
            Download Resume
          </a>
        </div>
      </div>

      </Reveal>

      <p className="mt-8 text-center text-xs text-neutral-500 sm:mt-10">
        © {new Date().getFullYear()} Purav Kamboj
      </p>
      <p className="mt-2 px-2 text-center text-[11px] leading-relaxed text-neutral-500">
        Based in Karnal, Haryana · Custom ERPs, Tally Automation &amp; CRMs for Delhi NCR, Chandigarh, India &amp; global agencies
      </p>
    </section>
  )
}
