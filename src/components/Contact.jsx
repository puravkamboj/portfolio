import { FileText, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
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
    <section id="contact" className="section-shell py-16 sm:py-24">
      <div
        {...spotlight}
        className="card spotlight-card relative flex flex-col items-start gap-6 p-6 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div>
          <SectionHeading eyebrow="Get in touch" title="Let's talk" />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Need a custom dashboard, ERP, or automation workflow built fast? Reach out directly on
            WhatsApp or email — I&apos;ll get back to you within a few hours.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-shine inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-6 py-2.5 text-sm font-semibold text-black transition-[background-position,transform] duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg"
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-surface-border px-4 py-2.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <link.icon size={15} />
              <span className="break-all">{link.label}</span>
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-surface-border px-4 py-2.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <FileText size={15} />
            Download Resume
          </a>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Purav Kamboj
      </p>
      <p className="mt-2 text-center text-[11px] text-neutral-500">
        Based in Karnal, Haryana · Custom ERPs, Tally Automation &amp; CRMs for Delhi NCR, Chandigarh, India &amp; global agencies
      </p>
    </section>
  )
}
