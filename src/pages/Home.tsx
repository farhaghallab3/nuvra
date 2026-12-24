import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import ProjectCard from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import { services } from '../data/services'

export default function Home() {
  return (
    <>
      <SEO title="Independent Digital Studio" description="NUVRA creates distinctive websites, digital products, and interfaces for ambitious brands." />
      <section className="hero-section">
        <div className="hero-kicker"><span>Independent studio</span><Link to="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link></div>
        <div className="hero-composition">
          <motion.h1 initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span>We shape</span>
            <span className="hero-indent">digital matter.</span>
          </motion.h1>
          <motion.div className="hero-note" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.55 }}>
            <span className="hero-note-label">Our practice / 01—03</span>
            <p>Think with intent.<br />Build with care.</p>
            <span className="hero-note-rule" aria-hidden="true" />
          </motion.div>
        </div>
        <div className="hero-bottom">
          <p>Websites and digital experiences with a point of view — built for clarity, character, and lasting use.</p>
          <div className="hero-actions">
            <a className="hero-work-link" href="#selected-work">Selected work <ArrowDown aria-hidden="true" /></a>
            <Link className="hero-contact-link" to="/contact">Have a project? <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="statement-section">
        <p className="eyebrow">Studio principle / 001</p>
        <h2>Good work doesn’t decorate an idea. It gives the idea a body.</h2>
      </section>

      <section id="selected-work" className="section selected-work">
        <div className="section-heading">
          <p><span>01</span> Selected work</p>
          <Link to="/work">View all projects <ArrowUpRight /></Link>
        </div>
        <div className="project-grid featured-grid">
          {projects.filter((project) => project.featured).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </section>

      <section className="section services-preview">
        <div className="section-heading">
          <p><span>02</span> Capabilities</p>
          <Link to="/services">Explore services <ArrowUpRight /></Link>
        </div>
        <div className="service-preview-list">
          {services.slice(0, 5).map((service) => (
            <Link key={service.id} to="/services" className="service-preview-row">
              <span>{service.number}</span>
              <div className="service-preview-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="philosophy-section">
        <p className="eyebrow">How we think</p>
        <div>
          <h2>Form follows feeling.</h2>
          <p>We begin with a clear question, remove what is unnecessary, and build around what makes a project distinct. Strategy, design, and development move together — because the details should carry the idea, not merely support it.</p>
          <Link className="text-link" to="/studio">Inside the studio <ArrowUpRight /></Link>
        </div>
      </section>
    </>
  )
}
