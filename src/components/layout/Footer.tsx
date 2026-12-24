import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/site'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p>Have something in mind?</p>
        <Link to="/contact">Let’s make it real <ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="footer-bottom">
        <Link className="brand footer-brand" to="/" aria-label={`${siteConfig.name} home`}>
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>{siteConfig.name}</span>
        </Link>
        {(siteConfig.email || siteConfig.whatsappNumber) && (
          <div className="footer-links">
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>Email</a>}
            {siteConfig.whatsappNumber && <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a>}
          </div>
        )}
        <p>© {currentYear} {siteConfig.name}</p>
      </div>
    </footer>
  )
}
