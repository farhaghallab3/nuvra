import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../components/common/SEO'
import ProjectCard from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import { siteConfig } from '../config/site'
import { createWhatsAppUrl } from '../utils/whatsapp'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <section className="page-hero"><h1>Project not found.</h1><Link className="text-link" to="/work"><ArrowLeft /> Back to work</Link></section>
  const related = projects.filter((item) => item.id !== project.id).slice(0, 2)
  const message = `Hello, I saw your ${project.title} project and would like to build something similar. Can we discuss my project?`
  const emailInquiryUrl = siteConfig.email
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(`A project like ${project.title}`)}&body=${encodeURIComponent(message)}`
    : undefined
  const inquiryUrl = siteConfig.whatsappNumber
    ? createWhatsAppUrl(siteConfig.whatsappNumber, message)
    : emailInquiryUrl

  return (
    <>
      <SEO title={project.title} description={project.shortDescription} />
      <section className="project-hero" style={{ '--project-accent': project.accent } as React.CSSProperties}>
        <Link className="back-link" to="/work"><ArrowLeft /> All work</Link>
        <div className="project-hero-title">
          <p>{project.category}{project.year ? ` / ${project.year}` : ''}</p>
          <h1>{project.title}</h1>
        </div>
        <div className="project-short-wrap">
          <p className="project-short">{project.shortDescription}</p>
          {project.liveUrl && <a className="live-project-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLinkLabel ?? 'Open live project'} <ExternalLink aria-hidden="true" /></a>}
        </div>
      </section>
      <section className="project-cover">
        <img src={project.coverImage} alt={`Art-directed ${project.title} project cover`} />
      </section>
      <section className="project-story">
        <div className="story-aside">
          <p>Project status</p><span>{project.status}</span>
          <p>Discipline</p><span>{project.category}</span>
        </div>
        <div className="story-body">
          <article><p className="eyebrow">Overview</p><h2>{project.overview}</h2></article>
          <div className="story-columns">
            <article><p className="eyebrow">Challenge</p><p>{project.challenge}</p></article>
            <article><p className="eyebrow">Solution</p><p>{project.solution}</p></article>
          </div>
          {project.technologies.length > 0 && <div className="technology-list"><p className="eyebrow">Technology</p>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
        </div>
      </section>
      {project.gallery.length > 1 && (
        <section className="project-gallery">
          {project.gallery.map((image) => <img key={image.src} src={image.src} alt={image.alt} data-layout={image.layout} loading="lazy" />)}
        </section>
      )}
      {inquiryUrl && (
        <section className="project-cta">
          <p className="eyebrow">Start a project</p>
          <h2>Want something in this direction?</h2>
          <a className="cta-link" href={inquiryUrl} target={siteConfig.whatsappNumber ? '_blank' : undefined} rel={siteConfig.whatsappNumber ? 'noreferrer' : undefined}>Discuss a similar project <ArrowUpRight /></a>
        </section>
      )}
      {project.showGithub && project.githubUrl && <a className="external-link" href={project.githubUrl} target="_blank" rel="noreferrer">View code <ExternalLink /></a>}
      <section className="section related-section">
        <div className="section-heading"><p><span>Next</span> Related projects</p></div>
        <div className="project-grid">{related.map((item, index) => <ProjectCard key={item.id} project={item} index={index} />)}</div>
      </section>
    </>
  )
}
