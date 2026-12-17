import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { aiProjects, coreProjects } from '../data/projects'
import { getServiceBySlug, serviceLandingData } from '../data/services'
import { navigateTo } from '../utils/router'
import { useSpotlight } from '../hooks/useSpotlight'

const allProjects = [...coreProjects, ...aiProjects]

function InternalLink({ href, className, children }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigateTo(href)
      }}
      className={className}
    >
      {children}
    </a>
  )
}

function ServiceView({ service }) {
  const spotlight = useSpotlight()
  const relatedProject = allProjects.find((p) => p.slug === service.relatedProjectSlug)

  return (
    <article className="section-shell py-8 sm:py-20">
      <div className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 sm:mb-8">
        <InternalLink href="/" className="inline-flex min-h-[36px] items-center gap-1.5 py-1 hover:text-accent">
          <ArrowLeft size={14} />
          Home
        </InternalLink>
        <span>/</span>
        <InternalLink href="/#services" className="inline-flex min-h-[36px] items-center py-1 hover:text-accent">
          Services
        </InternalLink>
        <span>/</span>
        <span className="text-neutral-200">{service.cardTitle}</span>
      </div>

      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
          {service.eyebrow}
        </p>
        <h1 className="text-gradient mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
          {service.headline}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-200 sm:mt-5 sm:text-lg">
          {service.intro}
        </p>
        <p className="mt-4 inline-flex flex-wrap rounded-full border border-accent/35 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
          {service.cardAnchor}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
        <section {...spotlight} className="card spotlight-card p-5 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-white">Who This Is Built For</h2>
          <ul className="mt-4 space-y-3">
            {service.idealFor.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-neutral-200">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section {...spotlight} className="card spotlight-card p-5 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-white">What You Get</h2>
          <ul className="mt-4 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-neutral-200">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {relatedProject && (
        <section className="card mt-6 p-5 sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Related Case Study
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-white">
                {relatedProject.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-300">{relatedProject.outcome}</p>
            </div>
            <InternalLink
              href={`/projects/${relatedProject.slug}/`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-accent/45 px-5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-black sm:w-auto"
            >
              Read Case Study
              <ArrowUpRight size={15} />
            </InternalLink>
          </div>
        </section>
      )}

      {service.faqs?.length > 0 && (
        <section className="mt-9 sm:mt-12">
          <h2 className="font-display text-xl font-semibold text-white">Frequently Asked</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="card p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

function ProjectCaseStudyView({ project }) {
  const otherServices = serviceLandingData

  return (
    <article className="section-shell py-8 sm:py-20">
      <div className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 sm:mb-8">
        <InternalLink href="/" className="inline-flex min-h-[36px] items-center gap-1.5 py-1 hover:text-accent">
          <ArrowLeft size={14} />
          Home
        </InternalLink>
        <span>/</span>
        <InternalLink href="/#projects" className="inline-flex min-h-[36px] items-center py-1 hover:text-accent">
          Projects
        </InternalLink>
        <span>/</span>
        <span className="text-neutral-200">{project.title}</span>
      </div>

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.category && (
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {project.category}
            </span>
          )}
          {project.statusLabel && (
            <span className="rounded-full border border-surface-border bg-surface-card px-3 py-0.5 text-xs text-neutral-300">
              {project.statusLabel}
            </span>
          )}
        </div>

        <h1 className="text-gradient mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-neutral-200 sm:mt-5 sm:text-lg">
          {project.outcome}{' '}
          {project.outcomeHighlight && (
            <strong className="font-semibold text-white">{project.outcomeHighlight}</strong>
          )}
        </p>
      </header>

      {(project.youtubeId || project.image) && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-surface-border bg-black shadow-glow-lg sm:mt-8">
          {project.youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&playsinline=1&modestbranding=1`}
              title={`${project.title} walkthrough video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-video w-full border-0 bg-black"
            />
          ) : (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={1600}
              height={912}
              decoding="async"
              className="aspect-video w-full object-cover"
            />
          )}
        </div>
      )}

      {project.highlights?.length > 0 && (
        <section className="card mt-7 p-5 sm:mt-10 sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Engineering Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-200 sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.details?.length > 0 && (
        <section className="card mt-5 p-5 sm:mt-6 sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            Architecture &amp; Deployment Notes
          </h2>
          <ul className="mt-4 space-y-3">
            {project.details.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.fullTech?.length > 0 && (
        <section className="mt-7 sm:mt-8">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
            Full Technical Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.fullTech.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-surface-border bg-surface-card px-3 py-1.5 text-xs text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {project.link && !project.link.startsWith('#') && (
        <div className="mt-8">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-surface-border px-5 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-accent hover:text-accent sm:w-auto"
          >
            {project.linkLabel || 'External Link'}
            <ExternalLink size={14} />
          </a>
        </div>
      )}

      <section className="mt-12 border-t border-surface-border pt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
          Explore Related Services
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherServices.map((s) => (
            <InternalLink
              key={s.slug}
              href={s.path}
              className="card p-4 transition-colors hover:border-accent/45"
            >
              <p className="font-display text-sm font-semibold text-white">{s.cardTitle}</p>
              <p className="mt-1 text-xs text-accent">{s.cardAnchor}</p>
            </InternalLink>
          ))}
        </div>
      </section>
    </article>
  )
}

export default function DetailPage({ route }) {
  if (route.type === 'service') {
    const svc = getServiceBySlug(route.data.slug)
    return svc ? <ServiceView service={svc} /> : null
  }
  if (route.type === 'project') {
    return <ProjectCaseStudyView project={route.data} />
  }
  return null
}
