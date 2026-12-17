import { ArrowUpRight, ExternalLink, Lock, MessageSquare, Play } from 'lucide-react'
import { useSpotlight } from '../hooks/useSpotlight'
import { useSmoothAnchor } from '../hooks/useSmoothAnchor'

const statusStyles = {
  live: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  pending: 'bg-neutral-500/10 text-neutral-300 border-neutral-500/25',
  research: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
  pilot: 'bg-accent/10 text-accent border-accent/35',
}

function MobileMediaBar({ project, onOpenModal }) {
  const demoHref = project.demoUrl
  const hasVideo = Boolean(project.youtubeId || project.video)

  return (
    <div className="mb-3.5 flex items-center justify-between gap-2.5 rounded-xl border border-surface-border/80 bg-surface/85 p-1.5 md:hidden">
      <button
        type="button"
        onClick={() => onOpenModal(project)}
        aria-label={hasVideo ? `Watch walkthrough for ${project.title}` : `Preview ${project.title}`}
        className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 px-1 text-left"
      >
        {project.image ? (
          <span className="relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-surface-border bg-black">
            <img
              src={project.image}
              alt=""
              width={160}
              height={91}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            {hasVideo && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                <Play size={12} className="translate-x-0.5 fill-accent text-accent" />
              </span>
            )}
          </span>
        ) : (
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
            {hasVideo ? (
              <Play size={13} className="translate-x-0.5 fill-accent/30" />
            ) : (
              <MessageSquare size={14} />
            )}
          </span>
        )}
        <span className="truncate text-xs font-medium text-neutral-300">
          {project.mediaLabel || 'Details'}
        </span>
      </button>

      {demoHref ? (
        <a
          href={demoHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs font-medium text-accent transition-colors active:scale-95 hover:bg-accent hover:text-black"
        >
          Live Demo
          <ExternalLink size={12} />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className={`inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors active:scale-95 ${
            hasVideo
              ? 'border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-black'
              : 'border-surface-border bg-surface-card text-neutral-200 hover:border-accent/50 hover:text-accent'
          }`}
        >
          {hasVideo ? 'Watch Demo' : 'Preview'}
          {hasVideo ? <Play size={11} className="fill-current" /> : <ArrowUpRight size={12} />}
        </button>
      )}
    </div>
  )
}

function MediaPreview({ project, onOpenModal }) {
  const demoHref = project.demoUrl
  const hasVideo = Boolean(project.youtubeId || project.video)

  return (
    <div className="relative mb-4 hidden aspect-video w-full overflow-hidden rounded-xl border border-surface-border/90 bg-surface md:block">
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
            width={1600}
            height={912}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover/media:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20 transition-opacity duration-300" />
          {project.mediaLabel && (
            <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-surface-border bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur">
              {project.mediaLabel}
            </span>
          )}
          {hasVideo && (
            <span className="pointer-events-none absolute left-1/2 top-1/2 inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/65 bg-black/75 text-accent shadow-glow backdrop-blur transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover/media:scale-110 md:group-hover/media:border-accent md:group-hover/media:shadow-glow-lg">
              <Play size={17} className="translate-x-0.5 fill-accent/40" />
            </span>
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          aria-label={`Preview details for ${project.title}`}
          className="group/media relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface-card via-surface to-black/80 p-3.5 text-left transition-colors duration-300 md:hover:to-accent/10"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <span className="text-[10px] font-medium text-neutral-400">WhatsApp Flow</span>
            </div>
            <span className="rounded-full border border-surface-border bg-surface/90 px-2 py-0.5 text-[10px] font-medium text-neutral-400">
              {project.mediaLabel || 'Pilot'}
            </span>
          </div>

          <div className="my-auto flex w-full flex-col gap-2 px-1">
            <div className="self-start rounded-lg rounded-tl-none border border-surface-border bg-surface-card px-2.5 py-1 text-[10px] text-neutral-300">
              &ldquo;Order 20 bags · Dealer #14&rdquo;
            </div>
            <div className="self-end rounded-lg rounded-tr-none border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] text-accent transition-transform duration-300 md:group-hover/media:translate-x-0.5">
              Stock reserved · Dispatch queued ✓
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-neutral-500">
            <span>Architecture &amp; pilot details</span>
            <MessageSquare size={12} className="text-accent/70" />
          </div>
        </button>
      )}

      {demoHref ? (
        <a
          href={demoHref}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-2.5 right-2.5 inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-accent/40 bg-black/85 px-3 py-1 text-xs font-medium text-accent backdrop-blur transition-colors hover:bg-accent hover:text-black"
        >
          Live Demo
          <ExternalLink size={12} />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className={`absolute bottom-2.5 right-2.5 inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur transition-colors ${
            hasVideo
              ? 'border-accent/50 bg-black/85 text-accent hover:bg-accent hover:text-black'
              : 'border-surface-border bg-black/80 text-neutral-300 hover:border-accent/50 hover:text-accent'
          }`}
        >
          {hasVideo ? 'Watch Demo' : 'Preview'}
          {hasVideo ? <Play size={11} className="fill-current" /> : <ArrowUpRight size={12} />}
        </button>
      )}
    </div>
  )
}

export default function ProjectCard({ project, showMedia = false, onOpenModal, className = '' }) {
  const spotlight = useSpotlight()
  const scrollToAnchor = useSmoothAnchor(-24)
  const isAnchorLink = project.link?.startsWith('#')

  return (
    <article
      {...spotlight}
      className={`card spotlight-card group flex min-w-0 max-w-full flex-col p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] md:active:scale-100 md:hover:-translate-y-1.5 md:hover:border-accent/45 md:hover:shadow-glow-lg ${className}`}
    >
      {showMedia && (
        <>
          <MobileMediaBar project={project} onOpenModal={onOpenModal} />
          <MediaPreview project={project} onOpenModal={onOpenModal} />
        </>
      )}

      {project.statusLabel && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium leading-tight ${
              statusStyles[project.status] || statusStyles.pending
            }`}
          >
            {project.statusLabel}
          </span>
        </div>
      )}

      <h4 className="min-w-0 font-display text-[17px] font-medium leading-snug tracking-tight text-white">
        {project.title}
      </h4>

      <p className="mt-2 text-[13.5px] leading-relaxed text-neutral-400">
        {project.cardOutcome || project.outcome}
      </p>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-surface-border/70 bg-surface/85 px-2 py-0.5 text-[11px] text-neutral-300 transition-colors duration-200 md:group-hover:border-accent/25"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-3.5 flex-1" />

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-surface-border/70 pt-2">
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="group/btn inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-light"
        >
          View details
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        </button>

        {project.link ? (
          <a
            href={project.link}
            {...(isAnchorLink
              ? { onClick: (e) => scrollToAnchor(e, project.link) }
              : { target: '_blank', rel: 'noreferrer' })}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-neutral-400 underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            {isAnchorLink && <Lock size={11} className="shrink-0 opacity-75" />}
            <span>{project.linkLabel || 'View link →'}</span>
          </a>
        ) : project.linkLabel ? (
          <span className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-neutral-500">
            <Lock size={12} />
            {project.linkLabel}
          </span>
        ) : null}
      </div>
    </article>
  )
}
