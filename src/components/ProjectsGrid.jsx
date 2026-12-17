import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { aiProjects, coreProjects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SmoothCollapse from './SmoothCollapse'

export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [showAiMobile, setShowAiMobile] = useState(false)
  const [firstAiProject, ...extraAiProjects] = aiProjects

  return (
    <section id="projects" className="section-shell border-t border-surface-border py-10 sm:py-16">
      <Reveal>
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects"
          description="Internal web systems, business automation, and applied computer vision."
        />
      </Reveal>

      <div className="mt-6 sm:mt-8">
        <h3 className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400 sm:mb-4">
          Software &amp; Automation
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coreProjects.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 75}
              className={`flex flex-col ${
                idx === coreProjects.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <ProjectCard
                project={project}
                showMedia
                onOpenModal={setSelectedProject}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={70}>
        <div className="mt-9 border-t border-surface-border/80 pt-7 sm:mt-12 sm:pt-9">
          <h3 className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400 sm:mb-4">
            Applied AI &amp; R&amp;D
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
            {firstAiProject && (
              <ProjectCard
                key={firstAiProject.slug}
                project={firstAiProject}
                showMedia={false}
                onOpenModal={setSelectedProject}
                className="md:h-full"
              />
            )}

            {extraAiProjects.map((project) => (
              <SmoothCollapse
                key={project.slug}
                open={showAiMobile}
                className="md:h-full"
                innerClassName="pt-4 md:pt-0 md:flex md:flex-col md:h-full"
              >
                <ProjectCard
                  project={project}
                  showMedia={false}
                  onOpenModal={setSelectedProject}
                  className="md:h-full md:flex-1"
                />
              </SmoothCollapse>
            ))}
          </div>

          {extraAiProjects.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAiMobile((v) => !v)}
              aria-expanded={showAiMobile}
              className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-surface-border bg-surface-card/70 px-4 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-accent/40 hover:text-accent md:hidden"
            >
              <span>
                {showAiMobile
                  ? 'Show fewer R&D projects'
                  : `Show ${extraAiProjects.length} more AI & R&D project`}
              </span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  showAiMobile ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}
        </div>
      </Reveal>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
