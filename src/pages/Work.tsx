import { useState } from 'react'
import SEO from '../components/common/SEO'
import ProjectCard from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import type { ProjectCategory } from '../types/project'

const categories: ('All' | ProjectCategory)[] = ['All', ...new Set(projects.map((project) => project.category))]

export default function Work() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const visible = category === 'All' ? projects : projects.filter((project) => project.category === category)
  return (
    <>
      <SEO title="Work" description="Explore selected digital projects, concepts, interfaces, and experiences from NUVRA." />
      <section className="page-hero">
        <p className="eyebrow">Selected work / studio projects</p>
        <h1>Work with<br />a pulse.</h1>
      </section>
      <section className="work-section">
        <div className="filter-bar" aria-label="Filter projects">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <p className="result-count" aria-live="polite">{visible.length.toString().padStart(2, '0')} projects</p>
        <div className="project-grid work-grid">
          {visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </section>
    </>
  )
}
