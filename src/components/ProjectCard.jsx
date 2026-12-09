import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Lock, Play } from 'lucide-react'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'
import { navigateTo } from '../utils/router'

const statusStyles = {
  live: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  pending: 'bg-neutral-500/10 text-neutral-300 border-neutral-500/30',
  research: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  pilot: 'bg-accent/15 text-accent border-accent/40',
}

const TILT_SPRING = { stiffness: 260, damping: 22, mass: 0.5 }

function MediaPreview({ project, onOpenModal }) {
  const demoHref = project.demoUrl
  const hasVideo = Boolean(project.youtubeId || project.video)

  return (
    <div className="relative mb-5 aspect-video w-full overflow-hidden rounded-xl border border-surface-border bg-surface">
      {project.image ? (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          aria-label={hasVideo ? `Watch walkthrough for ${project.title}` : `Preview ${project.title}`}
          className="group/media relative block h-full w-full text-left"
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover/media:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 transition-opacity duration-200 group-hover/media:from-black/65" />
          {project.mediaLabel && (
            <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-surface-border bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur">
              {project.mediaLabel}
            </span>
          )}
          {hasVideo && (
            <span className="pointer-events-none absolute left-1/2 top-1/2 inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/60 bg-black/75 text-accent shadow-glow backdrop-blur transition-transform duration-200 group-hover/media:scale-110">
              <Play size={17} className="translate-x-0.5 fill-accent/40" />
            </span>
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          aria-label={`Preview ${project.title}`}
          className="group/media relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface-card via-surface to-black/80 p-3.5 text-left transition-colors hover:from-surface-card hover:to-accent/10"
        >
          {/* Decorative wireframe chrome */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-neutral-700" />
              <span className="h-2 w-2 rounded-full bg-neutral-700" />
              <span className="h-2 w-2 rounded-full bg-accent/70" />
            </div>
            <span className="rounded-full border border-surface-border bg-surface/90 px-2 py-0.5 text-[10px] font-medium text-neutral-400">
              {project.mediaLabel || '60s Walkthrough'}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent transition-transform duration-200 group-hover/media:scale-110">
              <Play size={16} className="translate-x-0.5 fill-accent/30" />
            </span>
            <span className="text-[11px] font-medium text-neutral-400 group-hover/media:text-neutral-200">
              Screenshot / 60s Loom Preview
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 opacity-45">
            <div className="h-1.5 rounded-full bg-surface-border" />
            <div className="h-1.5 rounded-full bg-accent/40" />
            <div className="h-1.5 rounded-full bg-surface-border" />
          </div>
        </button>
      )}

      {demoHref ? (
        <a
          href={demoHref}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-accent/40 bg-black/85 px-2.5 py-1 text-[11px] font-medium text-accent backdrop-blur transition-colors hover:bg-accent hover:text-black"
        >
          Live Demo
          <ExternalLink size={11} />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className={`absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur transition-colors ${
            hasVideo
              ? 'border-accent/50 bg-black/85 text-accent hover:bg-accent hover:text-black'
              : 'border-surface-border bg-black/80 text-neutral-300 hover:border-accent/50 hover:text-accent'
          }`}
        >
          {hasVideo ? 'Watch Demo' : 'Live Demo'}
          {hasVideo ? <Play size={10} className="fill-current" /> : <ArrowUpRight size={11} />}
        </button>
      )}
    </div>
  )
}

export default function ProjectCard({ project, showMedia = false, onOpenModal }) {
  const cardRef = useRef(null)
  const scrollToAnchor = useSmoothAnchor(-64)
  const isAnchorLink = project.link?.startsWith('#')

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), TILT_SPRING)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), TILT_SPRING)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    el.style.setProperty('--x', `${x}px`)
    el.style.setProperty('--y', `${y}px`)

    mouseX.set(x / rect.width)
    mouseY.set(y / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.012, y: -4 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      className="card spotlight-card group flex flex-col p-6 transition-[border-color,box-shadow] duration-200 ease-out hover:border-accent/40 hover:shadow-glow-lg"
    >
      {showMedia && <MediaPreview project={project} onOpenModal={onOpenModal} />}

      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <h4 className="font-display text-lg font-semibold text-white">{project.title}</h4>
        {project.statusLabel && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none ${
              statusStyles[project.status] || statusStyles.pending
            }`}
          >
            {project.statusLabel}
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed text-neutral-300">
        {project.outcome}{' '}
        {project.outcomeHighlight && (
          <strong className="font-semibold text-white">{project.outcomeHighlight}</strong>
        )}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-surface-border bg-surface px-2.5 py-1 text-[11px] text-neutral-300 transition-colors group-hover:border-accent/25"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex-1" />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-light"
          >
            View details
            <ArrowUpRight size={15} />
          </button>

          <a
            href={`/projects/${project.slug}/`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
              e.preventDefault()
              navigateTo(`/projects/${project.slug}/`)
            }}
            className="inline-flex min-h-[36px] items-center text-xs font-medium text-neutral-400 transition-colors hover:text-accent"
          >
            Case study
          </a>
        </div>

        {project.link ? (
          <a
            href={project.link}
            {...(isAnchorLink
              ? { onClick: (e) => scrollToAnchor(e, project.link) }
              : { target: '_blank', rel: 'noreferrer' })}
            className="text-xs font-medium text-neutral-300 transition-colors hover:text-accent"
          >
            {project.linkLabel || 'View link →'}
          </a>
        ) : project.linkLabel ? (
          <span className="flex items-center gap-1.5 text-xs text-neutral-500">
            <Lock size={12} />
            {project.linkLabel}
          </span>
        ) : null}
      </div>
    </motion.article>
  )
}
