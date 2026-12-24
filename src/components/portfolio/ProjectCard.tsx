import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types/project'

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="project-card">
      <Link to={`/work/${project.slug}`} aria-label={`View ${project.title} project`}>
        <div className="project-image-wrap">
          <img src={project.thumbnail} alt={`Art-directed ${project.title} project cover`} loading={index > 1 ? 'lazy' : 'eager'} />
          <span className="project-index">0{index + 1}</span>
          <span className="project-status">{project.status === 'Live' ? 'Live project' : project.status === 'Private' ? 'Private workspace' : project.status === 'Concept' ? 'Studio concept' : project.status === 'Demo' ? 'Demo project' : project.status}</span>
          <span className="project-arrow"><ArrowUpRight aria-hidden="true" /></span>
        </div>
        <div className="project-meta">
          <div>
            <h3>{project.title}</h3>
            <p>{project.shortDescription}</p>
          </div>
          <div className="project-tags">
            <span>{project.category}</span>
            {project.tags[0] && <span>{project.tags[0]}</span>}
            {project.year && <span>{project.year}</span>}
          </div>
        </div>
      </Link>
    </article>
  )
}
