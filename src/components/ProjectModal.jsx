import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { ExternalLink, MessageCircle, X } from 'lucide-react'
import { navigateTo } from '../utils/router'

const statusStyles = {
  live: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  pending: 'bg-neutral-500/10 text-neutral-300 border-neutral-500/30',
  research: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  pilot: 'bg-accent/15 text-accent border-accent/40',
}

export default function ProjectModal({ project, onClose }) {
  const lenis = useLenis()

  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lenis?.stop()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
      lenis?.start()
    }
  }, [project, onClose, lenis])

  const whatsappHref = project
    ? project.whatsappUrl ||
      `https://wa.me/918199940090?text=${encodeURIComponent(
        `Hi Purav, I'd like something similar to "${project.title}"`
      )}`
    : ''

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="card relative w-full max-w-2xl overflow-hidden border-surface-border bg-surface-card shadow-glow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-surface/95 text-neutral-400 backdrop-blur transition-colors hover:border-accent/50 hover:text-white"
            >
              <X size={18} />
            </button>

            <div
              data-lenis-prevent
              className="modal-scroll max-h-[88vh] overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              <div className="pr-10">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {project.category && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                      {project.category}
                    </span>
                  )}
                  {project.statusLabel && (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-none ${
                        statusStyles[project.status] || statusStyles.pending
                      }`}
                    >
                      {project.statusLabel}
                    </span>
                  )}
                </div>

                <h3 id="project-modal-title" className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-base">
                  {project.outcome}{' '}
                  {project.outcomeHighlight && (
                    <strong className="font-semibold text-white">{project.outcomeHighlight}</strong>
                  )}
                </p>
              </div>

              {(project.youtubeId || project.video || project.image) && (
                <div className="mt-5 overflow-hidden rounded-xl border border-surface-border bg-black">
                  {project.youtubeId ? (
                    <iframe
                      key={project.youtubeId}
                      src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                      title={`${project.title} walkthrough video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="aspect-video w-full border-0 bg-black"
                    />
                  ) : project.video ? (
                    <video
                      src={project.video}
                      poster={project.image}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="aspect-video w-full bg-black object-contain"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="aspect-video w-full object-cover"
                    />
                  )}
                </div>
              )}

              {project.highlights?.length > 0 && (
                <div className="mt-6 rounded-xl border border-surface-border bg-surface/80 p-4 sm:p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Engineering Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-neutral-200">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.details?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {project.details.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-neutral-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {project.fullTech?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
                    Full Technical Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.fullTech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-surface-border bg-surface px-2.5 py-1 text-xs text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent-gradient bg-[length:200%_auto] bg-left px-5 py-2.5 text-sm font-semibold text-black transition-[background-position,transform] duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-glow-lg"
                >
                  <MessageCircle size={16} />
                  Want something similar? Chat on WhatsApp
                </a>

                <div className="flex flex-wrap items-center gap-4">
                  {project.link && !project.link.startsWith('#') && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-neutral-300 transition-colors hover:text-accent"
                    >
                      {project.linkLabel || 'View Link'}
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <a
                    href={`/projects/${project.slug}/`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                      e.preventDefault()
                      onClose()
                      navigateTo(`/projects/${project.slug}/`)
                    }}
                    className="inline-flex min-h-[40px] items-center text-xs font-medium text-neutral-400 transition-colors hover:text-accent"
                  >
                    Full case study →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
