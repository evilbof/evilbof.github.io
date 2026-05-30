import { useState } from 'react'
import SectionHeading from '../SectionHeading'
import Icon from '../Icon'
import { projects } from '../../data/content'

function ProjectLinks({ links }) {
  if (!links || Object.keys(links).length === 0) return null

  return (
    <div className="flex gap-4">
      {links.github && (
        <a
          href={links.github}
          aria-label="GitHub Repository"
          className="text-text-primary hover:text-primary-container transition-colors"
        >
          <Icon name="code" size={24} />
        </a>
      )}
      {links.external && (
        <a
          href={links.external}
          aria-label="External Link"
          className="text-text-muted hover:text-primary-container transition-colors"
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="open_in_new" size={links.github ? 24 : 20} />
        </a>
      )}
    </div>
  )
}

function CardProject({ project }) {
  return (
    <div className={`${project.span} glass-panel rounded-xl overflow-hidden group ambient-glow-hover flex flex-col p-8`}>
      <div className="flex justify-between items-center mb-8">
        <Icon name="folder_open" className="text-primary-container" size={40} />
        <ProjectLinks links={project.links} />
      </div>
      <h3 className="font-sans text-[24px] text-primary mb-3 group-hover:text-primary-container transition-colors">
        {project.title}
      </h3>
      <p className="font-sans text-body-md text-text-muted mb-6 flex-grow">{project.description}</p>
      <div className="flex flex-wrap gap-3 mt-auto">
        {project.tags.map((tag) => (
          <span key={tag} className="font-mono text-code-sm text-text-muted tech-tag px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function FeaturedProject({ project }) {
  const isBottom = project.layout === 'bottom'

  return (
    <div
      className={`${project.span} glass-panel rounded-xl overflow-hidden group ambient-glow-hover flex flex-col relative ${project.minHeight}`}
    >
      <div className="absolute inset-0 abstract-preview opacity-30 group-hover:opacity-40 transition-opacity duration-500" />
      <div
        className={`absolute inset-0 bg-gradient-to-${
          isBottom ? 't' : 'r'
        } from-surface-container-high via-surface-container-high/80 to-transparent`}
      />

      <div
        className={`relative z-10 p-8 flex flex-col h-full ${
          isBottom ? 'justify-end' : 'justify-center w-full md:w-2/3'
        }`}
      >
        {project.label && (
          <p className="font-mono text-label-mono text-primary-container mb-2">{project.label}</p>
        )}
        <h3
          className={`font-sans text-primary mb-4 group-hover:text-secondary-container transition-colors ${
            isBottom ? 'text-headline-md' : 'text-[28px]'
          }`}
        >
          {project.title}
        </h3>

        {isBottom ? (
          <div className="bg-surface/90 backdrop-blur-sm p-6 rounded border border-white/5 mb-6 text-text-muted font-sans text-body-md shadow-lg">
            {project.description}
          </div>
        ) : (
          <p className="text-text-muted font-sans text-body-md mb-6">{project.description}</p>
        )}

        <div className="flex flex-wrap gap-3 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className="font-mono text-code-sm text-text-muted tech-tag px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <ProjectLinks links={project.links} />
      </div>
    </div>
  )
}

function ProjectDetailPanel({ project, onClose }) {
  if (!project) return null

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 bg-black/50 z-[80] backdrop-blur-sm"
        onClick={onClose}
        aria-label="关闭详情"
      />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-[90] glass-panel border-l border-white/10 p-8 overflow-y-auto animate-[slideIn_0.3s_ease]">
        <div className="flex justify-between items-start mb-8">
          <div>
            {project.label && (
              <p className="font-mono text-label-mono text-primary-container mb-2">{project.label}</p>
            )}
            <h3 className="font-sans text-headline-md text-primary">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} className="text-text-muted hover:text-primary p-2">
            <Icon name="close" />
          </button>
        </div>

        <div className="abstract-preview h-48 rounded-lg mb-6 flex items-center justify-center">
          <span className="font-mono text-code-sm text-text-muted">Project Preview</span>
        </div>

        <p className="font-sans text-body-md text-text-muted mb-6 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-3 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="font-mono text-code-sm text-text-muted tech-tag px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <ProjectLinks links={project.links} />
      </aside>
    </>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative z-10 pb-section-padding px-gutter md:px-margin-desktop max-w-canvas mx-auto">
      <SectionHeading index="02." title="精选项目" align="right" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(300px,auto)]">
        {projects.map((project) =>
          project.featured ? (
            <button
              key={project.id}
              type="button"
              className={`${project.span} text-left`}
              onClick={() => setSelectedProject(project)}
            >
              <FeaturedProject project={project} />
            </button>
          ) : (
            <button
              key={project.id}
              type="button"
              className={`${project.span} text-left`}
              onClick={() => setSelectedProject(project)}
            >
              <CardProject project={project} />
            </button>
          ),
        )}
      </div>

      <div className="mt-16 text-center">
        <button
          type="button"
          className="inline-block font-mono text-label-mono text-primary-container border border-primary-container px-8 py-4 rounded light-sweep bg-transparent hover:bg-primary-container/10 transition-all duration-300"
        >
          查看全部归档
        </button>
      </div>

      <ProjectDetailPanel project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
