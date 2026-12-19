import { Fragment } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  ShieldCheck,
  TrendingUp,
  Users,
  XCircle,
} from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import { aiProjects, coreProjects } from '../data/projects'
import { getServiceBySlug, serviceLandingData } from '../data/services'
import { navigateTo } from '../utils/router'
import { useSpotlight } from '../hooks/useSpotlight'

const allProjects = [...coreProjects, ...aiProjects]

const serviceGuarantees = [
  '100% source code ownership',
  '30 days free post-launch bug-fix support',
  'Scoped via 1-page spec after a 15-min call',
]

function FormattedText({ text }) {
  if (!text) return null
  const parts = String(text).split(/(`[^`]+`|\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded border border-surface-border/80 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.88em] text-accent-light"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="italic text-white">
              {part.slice(1, -1)}
            </em>
          )
        }
        return <Fragment key={idx}>{part}</Fragment>
      })}
    </>
  )
}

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

function SectionLabel({ number, icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-accent/35 bg-accent/10 font-display text-[11px] font-semibold text-accent">
        {number}
      </span>
      {Icon && <Icon size={15} className="shrink-0 text-accent/90" />}
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</h2>
    </div>
  )
}

function ServiceView({ service }) {
  const spotlight = useSpotlight()
  const relatedProject = allProjects.find((p) => p.slug === service.relatedProjectSlug)

  return (
    <article className="section-shell py-8 sm:py-20">
      <div className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 sm:mb-8">
        <InternalLink
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1.5 py-1 hover:text-accent"
        >
          <ArrowLeft size={14} />
          Home
        </InternalLink>
        <span>/</span>
        <InternalLink
          href="/#process"
          className="inline-flex min-h-[36px] items-center py-1 hover:text-accent"
        >
          Process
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
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <p className="inline-flex flex-wrap rounded-full border border-accent/35 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
            {service.cardAnchor}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-300">
          {serviceGuarantees.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="shrink-0 text-accent" />
              {item}
            </span>
          ))}
        </div>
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
  const study = caseStudies[project.slug]
  const otherServices = serviceLandingData
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug)
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null

  return (
    <article className="section-shell py-8 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 sm:mb-8">
        <InternalLink
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1.5 py-1 hover:text-accent"
        >
          <ArrowLeft size={14} />
          Home
        </InternalLink>
        <span>/</span>
        <InternalLink
          href="/#projects"
          className="inline-flex min-h-[36px] items-center py-1 hover:text-accent"
        >
          Projects
        </InternalLink>
        <span>/</span>
        <span className="text-neutral-200">{project.title}</span>
      </div>

      {/* Section 1: Executive Summary & Impact Strip */}
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.category && (
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {project.category}
            </span>
          )}
          {(study?.status || project.statusLabel) && (
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
              {study?.status || project.statusLabel}
            </span>
          )}
        </div>

        <h1 className="text-gradient mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">
          {project.title}
        </h1>

        {study?.clientContext && (
          <p className="mt-2.5 text-sm font-medium text-neutral-400 sm:text-[15px]">
            {study.clientContext}
          </p>
        )}

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-200 sm:mt-5 sm:text-lg">
          <FormattedText text={study?.executiveSummary || project.outcome} />
        </p>

        {study && (
          <div className="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm">
            <div className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-surface-card/90 px-3.5 py-2 text-neutral-200">
              <Briefcase size={14} className="shrink-0 text-accent" />
              <span className="text-neutral-400">Role:</span>
              <span className="font-medium text-white">{study.role}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-surface-card/90 px-3.5 py-2 text-neutral-200">
              <Calendar size={14} className="shrink-0 text-accent" />
              <span className="text-neutral-400">Timeline:</span>
              <span className="font-medium text-white">{study.timeline}</span>
            </div>
          </div>
        )}
      </header>

      {study?.metrics?.length > 0 && (
        <section
          aria-label="Key impact metrics"
          className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-9 sm:grid-cols-3 sm:gap-4"
        >
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="card relative overflow-hidden border-accent/25 p-5 sm:p-6"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl" />
              <p className="relative font-display text-2xl font-semibold text-accent sm:text-3xl">
                {metric.value}
              </p>
              <p className="relative mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {metric.label}
              </p>
              <p className="relative mt-2 text-xs leading-relaxed text-neutral-400">
                {metric.note}
              </p>
            </div>
          ))}
        </section>
      )}

      {(project.youtubeId || project.image) && (
        <div className="mt-7 overflow-hidden rounded-2xl border border-surface-border bg-black shadow-glow-lg sm:mt-10">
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

      {study ? (
        <div className="mt-10 space-y-8 sm:mt-14 sm:space-y-12">
          {/* Section 2: Business Context & Problem Statement */}
          <section className="card p-5 sm:p-8">
            <SectionLabel number="02" icon={AlertTriangle}>
              Business Context &amp; Problem Statement
            </SectionLabel>
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
              <div className="space-y-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
                {study.businessContext.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    <FormattedText text={p} />
                  </p>
                ))}
              </div>
              <div className="rounded-xl border border-surface-border/90 bg-surface/75 p-4 sm:p-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                  Cost of Doing Nothing
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {study.businessContext.costOfInaction.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-xs leading-relaxed text-neutral-300 sm:text-sm"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                      <span>
                        <FormattedText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Stakeholder Discovery & Product Decisions */}
          <section className="card p-5 sm:p-8">
            <SectionLabel number="03" icon={Users}>
              Stakeholder Discovery &amp; Product Decisions
            </SectionLabel>

            <div className="mt-5 rounded-xl border border-surface-border/80 bg-surface/60 p-4 sm:p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                Who Shaped the Requirements
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {study.stakeholderDiscovery.interviewed.map((person) => (
                  <li
                    key={person}
                    className="flex gap-2.5 text-xs leading-relaxed text-neutral-300 sm:text-sm"
                  >
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                    <span>
                      <FormattedText text={person} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {study.stakeholderDiscovery.keyDecisions.map((item) => (
                <div
                  key={item.decision}
                  className="flex flex-col rounded-xl border border-surface-border bg-surface/75 p-4 sm:p-5"
                >
                  <h3 className="font-display text-sm font-semibold leading-snug text-white sm:text-[15px]">
                    <FormattedText text={item.decision} />
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-neutral-300 sm:text-[13px]">
                    <FormattedText text={item.why} />
                  </p>
                  <div className="mt-4 border-t border-surface-border/75 pt-3">
                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-neutral-400">
                      <XCircle size={13} className="mt-0.5 shrink-0 text-neutral-500" />
                      <span>
                        <strong className="font-medium text-neutral-300">Rejected:</strong>{' '}
                        <FormattedText text={item.rejected} />
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: System Architecture & Execution */}
          <section className="card p-5 sm:p-8">
            <SectionLabel number="04" icon={Layers}>
              System Architecture &amp; Execution
            </SectionLabel>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-200 sm:text-base">
              <FormattedText text={study.architecture.overview} />
            </p>

            {/* Clean Visual Workflow Diagram */}
            <div className="mt-6">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                End-to-End Operational Flow
              </p>
              <ol
                className={`grid grid-cols-1 gap-3 md:grid-cols-2 ${
                  study.architecture.workflow.length >= 5
                    ? 'lg:grid-cols-5'
                    : 'lg:grid-cols-4'
                }`}
              >
                {study.architecture.workflow.map((node, idx) => (
                  <li
                    key={node.step}
                    className="relative flex flex-col rounded-xl border border-surface-border bg-surface/85 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold tracking-wider text-accent">
                        {node.step}
                      </span>
                      {idx < study.architecture.workflow.length - 1 && (
                        <ArrowRight
                          size={13}
                          className="hidden shrink-0 text-accent/55 lg:block"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-white">
                      {node.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                      <FormattedText text={node.detail} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 border-t border-surface-border/75 pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                Why Each Technical Choice Fit the Business Constraint
              </h3>
              <div className="mt-3.5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {study.architecture.techChoices.map((tc) => (
                  <div
                    key={tc.choice}
                    className="rounded-xl border border-surface-border/80 bg-surface/55 p-4"
                  >
                    <p className="font-display text-sm font-semibold text-accent-light">
                      <FormattedText text={tc.choice} />
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                      <FormattedText text={tc.rationale} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: Constraints, Risks & Trade-Offs Solved */}
          <section className="card p-5 sm:p-8">
            <SectionLabel number="05" icon={ShieldCheck}>
              Constraints, Risks &amp; Trade-Offs Solved
            </SectionLabel>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {study.constraints.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-xl border border-surface-border bg-surface/75 p-4 sm:p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-white sm:text-[15px]">
                    {item.title}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-xs leading-relaxed sm:text-[13px]">
                    <p className="text-neutral-400">
                      <strong className="font-medium text-neutral-200">Challenge:</strong>{' '}
                      <FormattedText text={item.problem} />
                    </p>
                    <p className="text-neutral-300">
                      <strong className="font-medium text-accent">Resolution:</strong>{' '}
                      <FormattedText text={item.resolution} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Quantified Outcomes & Product / Leadership Learnings */}
          <section className="card p-5 sm:p-8">
            <SectionLabel number="06" icon={TrendingUp}>
              Quantified Outcomes &amp; Product / Leadership Learnings
            </SectionLabel>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-200 sm:text-base">
              <FormattedText text={study.outcomes.summary} />
            </p>

            {/* Before vs. After Comparison */}
            <div className="mt-6 overflow-hidden rounded-xl border border-surface-border">
              <div className="hidden grid-cols-[1fr_1.15fr_1.15fr] border-b border-surface-border bg-surface px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 sm:grid">
                <span>Dimension</span>
                <span>Before</span>
                <span className="text-accent">After</span>
              </div>
              <div className="divide-y divide-surface-border/80 bg-surface/55">
                {study.outcomes.comparison.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-1 gap-2 px-4 py-3.5 text-xs sm:grid-cols-[1fr_1.15fr_1.15fr] sm:items-center sm:gap-4 sm:text-[13px]"
                  >
                    <p className="font-display font-semibold text-white">{row.dimension}</p>
                    <p className="text-neutral-400">
                      <span className="mr-1.5 font-semibold uppercase tracking-wide text-neutral-500 sm:hidden">
                        Before:
                      </span>
                      <FormattedText text={row.before} />
                    </p>
                    <p className="text-neutral-200">
                      <span className="mr-1.5 font-semibold uppercase tracking-wide text-accent sm:hidden">
                        After:
                      </span>
                      <FormattedText text={row.after} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                  Key Product &amp; Business Takeaways
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {study.outcomes.learnings.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex gap-2.5 text-xs leading-relaxed text-neutral-200 sm:text-sm"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        <FormattedText text={lesson} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-accent/35 bg-accent/[0.06] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-accent">
                  <Compass size={15} className="shrink-0" />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                    What I&apos;d Do Differently at 10× Scale
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  <FormattedText text={study.outcomes.scaleNext} />
                </p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        project.highlights?.length > 0 && (
          <section className="card mt-7 p-5 sm:mt-10 sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Engineering Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-neutral-200 sm:text-base"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      )}

      {project.fullTech?.length > 0 && (
        <section className="mt-8 sm:mt-10">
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
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-accent/45 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-black sm:w-auto"
          >
            {project.linkLabel || 'External Link'}
            <ExternalLink size={14} />
          </a>
        </div>
      )}

      {(prevProject || nextProject) && (
        <nav
          aria-label="More case studies"
          className="mt-10 grid grid-cols-1 gap-3 border-t border-surface-border pt-8 sm:grid-cols-2 sm:gap-4"
        >
          {prevProject ? (
            <InternalLink
              href={`/projects/${prevProject.slug}/`}
              className="card flex flex-col gap-1 p-4 transition-colors hover:border-accent/45"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                <ArrowLeft size={12} />
                Previous Case Study
              </span>
              <span className="font-display text-sm font-semibold text-white">
                {prevProject.title}
              </span>
            </InternalLink>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject && (
            <InternalLink
              href={`/projects/${nextProject.slug}/`}
              className="card flex flex-col items-start gap-1 p-4 transition-colors hover:border-accent/45 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                Next Case Study
                <ArrowRight size={12} />
              </span>
              <span className="font-display text-sm font-semibold text-white">
                {nextProject.title}
              </span>
            </InternalLink>
          )}
        </nav>
      )}

      <section className="mt-10 border-t border-surface-border pt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
          Explore Capabilities &amp; Engagement Models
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
