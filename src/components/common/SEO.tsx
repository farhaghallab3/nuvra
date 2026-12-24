import { useEffect } from 'react'
import { siteConfig } from '../../config/site'

export default function SEO({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — ${siteConfig.name}`
    const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, key)
        document.head.appendChild(meta)
      }
      meta.content = content
    }
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', `${title} — ${siteConfig.name}`)
    setMeta('property', 'og:description', description)

    if (siteConfig.siteUrl) {
      const canonicalUrl = `${siteConfig.siteUrl}${window.location.pathname}`
      setMeta('property', 'og:url', canonicalUrl)
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = canonicalUrl
    }
  }, [title, description])
  return null
}
