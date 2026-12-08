import { motion } from 'framer-motion'
import { ArrowDown, FileText, MessageCircle } from 'lucide-react'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'

const WHATSAPP_URL = 'https://wa.me/918307064620'

export default function Hero() {
  const scrollToAnchor = useSmoothAnchor(-64)

  return (
    <section
      id="top"
      className="section-shell relative flex flex-col justify-center pb-16 pt-12 sm:py-24 lg:min-h-[82vh]"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 animate-float rounded-full bg-accent/10 blur-3xl sm:h-80 sm:w-80" />

      <div className="max-w-3xl">
        <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          CUSTOM SOFTWARE &amp; AUTOMATION
        </p>

        <h1 className="text-gradient font-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          Purav Kamboj
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-xl sm:leading-relaxed">
          I build custom ERPs, internal dashboards, and Tally/WhatsApp automation for growing
          businesses and agencies.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-shine group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-6 py-3 text-sm font-semibold text-black transition-[background-position,transform] duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg"
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
          </a>
          <a
            href="#projects"
            onClick={(e) => scrollToAnchor(e, '#projects')}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-surface-border px-5 py-3 text-sm font-medium text-neutral-200 transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-glow"
          >
            View Projects
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:text-accent"
          >
            <FileText size={15} />
            Resume
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-500 lg:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  )
}
