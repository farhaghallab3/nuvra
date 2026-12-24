import { useEffect } from 'react'
import { siteConfig } from '../../config/site'

export default function SEO({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — ${siteConfig.name}`
    const setMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = name
        document.head.appendChild(meta)
      }
      meta.content = content
    }
    setMeta('description', description)
    setMeta('og:title', `${title} — ${siteConfig.name}`)
    setMeta('og:description', description)
  }, [title, description])
  return null
}
