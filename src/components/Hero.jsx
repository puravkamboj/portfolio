import { ArrowDown, FileText, Mail } from 'lucide-react'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'

const focusItems = [
  'ERPs & Internal Systems',
  'Automation & Data Pipelines',
  'Applied Computer Vision',
]

export default function Hero() {
  const scrollToAnchor = useSmoothAnchor(-24)

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-8 pt-8 sm:py-16 lg:py-20"
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 hidden h-80 w-80 rounded-full opacity-75 sm:block"
        style={{
          background: 'radial-gradient(circle, rgba(242,181,68,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="section-shell relative my-auto py-4">
        <div className="max-w-2xl">
          <p className="hero-enter mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-accent sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute hidden h-full w-full rounded-full bg-accent opacity-75 md:inline-flex md:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            SYSTEMS ENGINEER · B2B PRODUCT BUILDER
          </p>

          <h1
            style={{ animationDelay: '70ms' }}
            className="hero-enter font-display text-[2.15rem] font-semibold leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            ERPs, automation &amp; applied AI — built for{' '}
            <span className="text-gradient">measurable operations.</span>
          </h1>

          <p
            style={{ animationDelay: '140ms' }}
            className="hero-enter mt-4 max-w-xl text-base leading-relaxed text-neutral-300 sm:mt-5 sm:text-lg sm:leading-relaxed"
          >
            I architect end-to-end B2B systems — from multi-tenant ERPs and operational automation
            to multi-stream computer vision — translating business bottlenecks into resilient
            software.
          </p>

          <div
            style={{ animationDelay: '210ms' }}
            className="hero-enter mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <a
              href="#projects"
              onClick={(e) => scrollToAnchor(e, '#projects')}
              className="btn-shine group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-6 py-3 text-sm font-semibold text-black transition-[background-position,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg active:scale-[0.985] sm:min-h-[44px] sm:w-auto"
            >
              Explore Work
              <ArrowDown
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                onClick={(e) => scrollToAnchor(e, '#contact')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-surface-border px-4 py-2.5 text-[13px] font-medium text-neutral-200 transition-[transform,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-glow active:scale-[0.985] sm:flex-initial sm:gap-2 sm:px-5 sm:text-sm"
              >
                <Mail size={15} className="shrink-0" />
                Get in Touch
              </a>
              <a
                href="/Purav_Kamboj_Resume_Light.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-surface-border px-4 py-2.5 text-[13px] font-medium text-neutral-300 transition-[color,border-color,transform] duration-200 hover:border-accent/50 hover:text-accent active:scale-[0.985] sm:border-transparent sm:px-3.5 sm:text-sm sm:text-neutral-400"
              >
                <FileText size={15} className="shrink-0" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ animationDelay: '280ms' }}
        className="section-shell hero-enter relative mt-4 flex flex-col items-start justify-between gap-3.5 border-t border-surface-border/60 pt-4 sm:flex-row sm:items-center"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-400">
          {focusItems.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent/80" />
              {item}
            </span>
          ))}
        </div>

        <a
          href="#projects"
          onClick={(e) => scrollToAnchor(e, '#projects')}
          className="group -my-2 inline-flex min-h-[44px] items-center gap-1.5 py-2 text-[11px] uppercase tracking-[0.22em] text-neutral-500 transition-colors hover:text-accent"
        >
          <span>Selected Work</span>
          <ArrowDown size={13} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  )
}
