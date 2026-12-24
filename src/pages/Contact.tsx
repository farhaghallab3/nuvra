import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import SEO from '../components/common/SEO'
import { siteConfig } from '../config/site'
import { createWhatsAppUrl } from '../utils/whatsapp'

export default function Contact() {
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [service, setService] = useState('Custom Website Development')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')

  const hasWhatsApp = Boolean(siteConfig.whatsappNumber)
  const hasEmail = Boolean(siteConfig.email)
  const hasContactChannel = hasWhatsApp || hasEmail
  const message = `Hello NUVRA,\n\nName: ${name}\nBusiness: ${business || 'Not provided'}\nService: ${service}\nBudget: ${budget || 'Not specified'}\n\nProject brief:\n${description}`
  const emailLink = hasEmail
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Project inquiry — ${service}`)}&body=${encodeURIComponent(message)}`
    : undefined

  function submit(event: FormEvent) {
    event.preventDefault()
    if (hasWhatsApp) {
      window.open(createWhatsAppUrl(siteConfig.whatsappNumber, message), '_blank', 'noopener,noreferrer')
    } else if (emailLink) {
      window.location.assign(emailLink)
    }
  }

  return (
    <>
      <SEO title="Contact" description="Contact NUVRA to discuss a website, digital product, interface, or creative web project." />
      <section className="contact-page">
        <div className="contact-intro">
          <p className="eyebrow">Start a conversation</p>
          <h1>Bring us the<br />right question.</h1>
          <p>Share the shape of your project. We’ll respond with the next useful step.</p>
          {hasContactChannel && (
            <div className="contact-options">
              {hasWhatsApp && <a href={createWhatsAppUrl(siteConfig.whatsappNumber, 'Hello NUVRA, I would like to discuss a project.')} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp <span>{siteConfig.whatsappDisplay || siteConfig.whatsappNumber}</span></a>}
              {hasEmail && <a href={`mailto:${siteConfig.email}`}><Mail /> Email <span>{siteConfig.email}</span></a>}
            </div>
          )}
        </div>
        {hasContactChannel ? (
          <form className="brief-form" onSubmit={submit}>
            <div className="form-row">
              <label>Name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>
              <label>Business <span>(optional)</span><input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Company or project" /></label>
            </div>
            <label>Service
              <select value={service} onChange={(event) => setService(event.target.value)}>
                <option>Custom Website Development</option><option>Landing Page</option><option>UI/UX Design</option><option>E-commerce Experience</option><option>Dashboard or Web Application</option><option>Website Redesign</option><option>Deployment and Maintenance</option><option>Something else</option>
              </select>
            </label>
            <label>Project description<textarea required value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What are you making? What should it change or achieve?" /></label>
            <label>Estimated budget <span>(optional)</span><input value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="A range or 'Not sure yet'" /></label>
            <div className="form-actions">
              <button type="submit">{hasWhatsApp ? 'Send via WhatsApp' : 'Send via email'} <ArrowUpRight /></button>
              {hasWhatsApp && emailLink && <a href={emailLink}>Or use email <ArrowUpRight /></a>}
            </div>
          </form>
        ) : (
          <div className="contact-unavailable-panel">
            <p className="eyebrow">Contact channels</p>
            <p>Direct contact details are not configured yet. Please check back soon.</p>
          </div>
        )}
      </section>
    </>
  )
}
