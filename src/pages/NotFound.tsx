import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <section className="not-found">
      <SEO title="Page not found" description="The requested page could not be found." />
      <p>404 / Lost index</p>
      <h1>This page is out<br />of circulation.</h1>
      <Link to="/"><ArrowLeft /> Return home</Link>
    </section>
  )
}
