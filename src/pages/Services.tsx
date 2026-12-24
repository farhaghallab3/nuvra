import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <SEO title="Services" description="Website development, UI/UX design, e-commerce, digital products, redesign, and maintenance from NUVRA." />
      <section className="page-hero services-hero">
        <p className="eyebrow">What we shape</p>
        <h1>Design +<br />development.</h1>
      </section>
      <section className="services-list">
        {services.map((service) => (
          <article className="service-detail" key={service.id}>
            <div className="service-number">{service.number}</div>
            <div className="service-title"><h2>{service.title}</h2><p>{service.description}</p></div>
            <div className="service-info">
              <div><p className="eyebrow">Suitable for</p><p>{service.suitableFor}</p></div>
              <div><p className="eyebrow">You receive</p><ul>{service.includes.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><p className="eyebrow">Expected outcome</p><p>{service.outcome}</p></div>
            </div>
          </article>
        ))}
      </section>
      <section className="simple-cta">
        <p>Have a project that doesn’t fit a box?</p>
        <Link to="/contact">Tell us about it <ArrowUpRight /></Link>
      </section>
    </>
  )
}
