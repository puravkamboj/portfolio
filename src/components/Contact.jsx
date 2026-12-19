import { useState } from 'react'
import { Check, Copy, FileText, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const WHATSAPP_URL = 'https://wa.me/918199940090'

const copyableLinks = [
  {
    id: 'email',
    label: 'purav@puravkamboj.com',
    copyValue: 'purav@puravkamboj.com',
    href: 'mailto:purav@puravkamboj.com',
    icon: Mail,
    copyLabel: 'Copy email address',
  },
  {
    id: 'phone',
    label: '+91 8199940090',
    copyValue: '+91 8199940090',
    href: 'tel:+918199940090',
    icon: Phone,
    copyLabel: 'Copy phone number',
  },
]

const externalLinks = [
  {
    label: 'linkedin.com/in/puravkamboj',
    href: 'https://linkedin.com/in/puravkamboj',
    icon: Linkedin,
  },
  {
    label: 'Download Resume (Print)',
    href: '/Purav_Kamboj_Resume_Light.pdf',
    icon: FileText,
  },
  {
    label: 'Web Resume (Dark)',
    href: '/resume.pdf',
    icon: FileText,
  },
]

export default function Contact() {
  const spotlight = useSpotlight()
  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = async (id, value) => {
    let copied = false
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value)
        copied = true
      } catch {
        copied = false
      }
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea')
        ta.value = value
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        copied = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        copied = false
      }
    }

    if (copied) {
      setCopiedId(id)
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 2000)
    }
  }

  return (
    <section id="contact" className="section-shell border-t border-surface-border pb-16 pt-10 sm:py-16">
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
              className="btn-shine inline-flex min-h-[48px] w-full items-center justify-start gap-2.5 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-5 py-2.5 text-sm font-semibold text-black transition-[background-position,transform] duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg sm:min-h-[44px] sm:w-auto sm:justify-center sm:gap-2 sm:px-6"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>

            {copyableLinks.map((link) => {
              const Icon = link.icon
              const isCopied = copiedId === link.id
              return (
                <div
                  key={link.id}
                  className="inline-flex min-h-[44px] w-full items-center justify-between overflow-hidden rounded-full border border-surface-border transition-colors duration-200 hover:border-accent/60 sm:w-auto"
                >
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-start gap-2.5 pl-5 pr-2.5 text-sm text-neutral-200 transition-colors hover:text-accent sm:gap-2 sm:pl-4"
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(link.id, link.copyValue)}
                    aria-label={link.copyLabel}
                    title={isCopied ? 'Copied!' : link.copyLabel}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-l border-surface-border/70 px-3 text-xs text-neutral-400 transition-colors hover:bg-surface-card hover:text-accent"
                  >
                    {isCopied ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400">
                        <Check size={14} />
                        <span className="sr-only">Copied</span>
                      </span>
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              )
            })}

            {externalLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-start gap-2.5 rounded-full border border-surface-border px-5 py-2.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto sm:gap-2 sm:px-4"
                >
                  <Icon size={15} className="shrink-0" />
                  <span className="truncate">{link.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </Reveal>

      <p className="mt-8 text-left text-xs text-neutral-500 sm:mt-10 sm:text-center">
        © {new Date().getFullYear()} Purav Kamboj
      </p>
      <p className="mt-2 text-left text-[11px] leading-relaxed text-neutral-500 sm:px-2 sm:text-center">
        Systems Engineer &amp; B2B Product Builder — ERPs, Automation &amp; Applied AI · Based in Karnal, Haryana · India &amp; Global
      </p>
    </section>
  )
}
