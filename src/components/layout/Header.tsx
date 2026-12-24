import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../../config/site'

const links = [
  ['Work', '/work'],
  ['Services', '/services'],
  ['Studio', '/studio'],
  ['Contact', '/contact'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true">N</span>
        <span>{siteConfig.name}</span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, to]) => (
          <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
        ))}
      </nav>
      <Link className="header-cta" to="/contact">Start a project <span aria-hidden="true">↗</span></Link>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div id="mobile-menu" className={open ? 'mobile-menu open' : 'mobile-menu'} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile navigation">
          {links.map(([label, to], index) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
