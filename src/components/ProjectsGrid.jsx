import { useState } from 'react'
import { aiProjects, coreProjects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SectionHeading from './SectionHeading'

export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="section-shell py-16 sm:py-24">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title="Projects"
        description="Production B2B systems and automation built for real operational workflows, followed by applied computer vision R&D."
      />

      <div className="mt-10">
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Core B2B Systems &amp; Automation
        </h3>
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: '1000px' }}
        >
          {coreProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              showMedia
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <div className="mt-14 border-t border-surface-border pt-10">
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-400">
          APPLIED AI &amp; R&amp;D
        </h3>
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
          style={{ perspective: '1000px' }}
        >
          {aiProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              showMedia={false}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
