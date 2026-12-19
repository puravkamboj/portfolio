import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ExternalLink, X } from 'lucide-react'
import { getLenisInstance } from '../utils/lenisBridge'
import { navigateTo } from '../utils/router'

const statusStyles = {
  live: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  pending: 'bg-neutral-500/10 text-neutral-300 border-neutral-500/25',
  research: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
  pilot: 'bg-accent/10 text-accent border-accent/35',
}

export default function ProjectModal({ project, onClose }) {
  const [renderedProject, setRenderedProject] = useState(project)
  const [entered, setEntered] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    setVideoReady(false)
    if (project) {
      setRenderedProject(project)
      const raf = requestAnimationFrame(() => setEntered(true))
      return () => cancelAnimationFrame(raf)
    }

    setEntered(false)
    const timer = setTimeout(() => setRenderedProject(null), 200)
    return () => clearTimeout(timer)
  }, [project])

  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    const prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lenis = getLenisInstance()
    lenis?.stop()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevBodyOverflow
      lenis?.start()
    }
  }, [project, onClose])

  const goToContact = (e) => {
    e.preventDefault()
    onClose()
    setTimeout(() => {
      const target = document.getElementById('contact')
      if (target) {
        const lenis = getLenisInstance()
        if (lenis) lenis.scrollTo(target, { offset: -24, duration: 0.8 })
        else target.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigateTo('/#contact')
      }
    }, 220)
  }

  if (typeof document === 'undefined' || !renderedProject) return null

  const hasMedia = Boolean(
    renderedProject.youtubeId || renderedProject.video || renderedProject.image
  )

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/75 p-4 transition-opacity duration-200 ease-out sm:p-6 md:backdrop-blur-sm ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className={`card relative flex max-h-[84dvh] w-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-glow-lg transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hasMedia ? 'max-w-xl md:max-h-[560px] md:max-w-[980px]' : 'max-w-lg md:max-h-[580px]'
        } ${entered ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-[0.96] opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-w-0 shrink-0 items-center justify-between gap-3 border-b border-surface-border/70 bg-surface-card px-5 py-3 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {renderedProject.category && (
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                {renderedProject.category}
              </span>
            )}
            {renderedProject.statusLabel && (
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-none ${
                  statusStyles[renderedProject.status] || statusStyles.pending
                }`}
              >
                {renderedProject.statusLabel}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="-mr-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface text-neutral-300 transition-colors hover:border-accent/50 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div
          data-lenis-prevent
          className={`modal-scroll min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain ${
            hasMedia ? 'md:grid md:grid-cols-[1.52fr_1fr] md:overflow-hidden' : ''
          }`}
        >
          {hasMedia && (
            <div className="flex flex-col justify-center gap-3 px-4 pt-4 sm:px-5 md:border-r md:border-surface-border/70 md:bg-black/35 md:p-5">
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-surface-border bg-black">
                {renderedProject.youtubeId ? (
                  <>
                    {renderedProject.image && (
                      <img
                        src={renderedProject.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                    )}
                    {!videoReady && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45">
                        <span className="rounded-full border border-surface-border bg-black/80 px-3 py-1 text-[11px] font-medium text-neutral-200">
                          Loading walkthrough…
                        </span>
                      </div>
                    )}
                    <iframe
                      key={renderedProject.youtubeId}
                      src={`https://www.youtube.com/embed/${renderedProject.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                      title={`${renderedProject.title} walkthrough video`}
                      onLoad={() => setVideoReady(true)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${
                        videoReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                ) : renderedProject.video ? (
                  <video
                    src={renderedProject.video}
                    poster={renderedProject.image}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full bg-black object-contain"
                  />
                ) : (
                  <img
                    src={renderedProject.image}
                    alt={`${renderedProject.title} preview`}
                    width={1600}
                    height={912}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>

              {renderedProject.fullTech?.length > 0 && (
                <div className="hidden flex-wrap gap-1.5 md:flex">
                  {renderedProject.fullTech.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-surface/90 px-2 py-0.5 text-[11px] text-neutral-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          <div
            data-lenis-prevent
            className="modal-scroll flex min-w-0 flex-col justify-between px-5 py-4 sm:p-5 md:overflow-y-auto md:overscroll-contain"
          >
            <div>
              <h3
                id="project-modal-title"
                className="font-display text-lg font-semibold text-white sm:text-xl"
              >
                {renderedProject.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {renderedProject.outcome}{' '}
                {renderedProject.outcomeHighlight && (
                  <strong className="font-semibold text-white">
                    {renderedProject.outcomeHighlight}
                  </strong>
                )}
              </p>

              {renderedProject.highlights?.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 border-t border-surface-border/70 pt-3">
                  {renderedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-xs leading-relaxed text-neutral-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {renderedProject.fullTech?.length > 0 && (
                <div className={`mt-4 flex flex-wrap gap-1.5 ${hasMedia ? 'md:hidden' : ''}`}>
                  {renderedProject.fullTech.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-surface px-2 py-0.5 text-[11px] text-neutral-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-surface-border/80 pt-3">
              <a
                href="/#contact"
                onClick={goToContact}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-accent/45 bg-accent/10 px-4 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-black"
              >
                <span>Discuss similar</span>
                <ArrowRight size={13} className="shrink-0" />
              </a>

              <div className="flex items-center gap-3">
                {renderedProject.link && !renderedProject.link.startsWith('#') && (
                  <a
                    href={renderedProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-neutral-300 transition-colors hover:text-accent"
                  >
                    {renderedProject.linkLabel || 'View Link'}
                    <ExternalLink size={12} />
                  </a>
                )}
                <a
                  href={`/projects/${renderedProject.slug}/`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    e.preventDefault()
                    onClose()
                    navigateTo(`/projects/${renderedProject.slug}/`)
                  }}
                  className="inline-flex min-h-[44px] items-center text-xs font-medium text-accent/90 underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  Read Case Study →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
