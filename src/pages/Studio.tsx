import SEO from '../components/common/SEO'

export default function Studio() {
  return (
    <>
      <SEO title="Studio" description="Learn how NUVRA approaches digital strategy, design, development, and collaboration." />
      <section className="page-hero studio-hero">
        <p className="eyebrow">The studio / independent collective</p>
        <h1>Small in scale.<br /><em>Wide in range.</em></h1>
      </section>
      <section className="studio-intro">
        <p className="eyebrow">Our premise</p>
        <h2>We are a collaborative digital studio for brands that value intent over noise.</h2>
      </section>
      <section className="principles-section">
        <div className="principle"><span>01</span><h3>Find the essential</h3><p>We clarify the problem before adding language, interface, or motion.</p></div>
        <div className="principle"><span>02</span><h3>Make it distinct</h3><p>We build from a project’s actual character, rather than applying a familiar formula.</p></div>
        <div className="principle"><span>03</span><h3>Carry intent through</h3><p>Concept, interface, and code are considered as one continuous experience.</p></div>
      </section>
      <section className="process-section">
        <p className="eyebrow">How we work</p>
        <div className="process-list">
          {[
            ['01', 'Listen', 'We establish the context, audience, ambition, and constraints before decisions are made.'],
            ['02', 'Define', 'We turn the brief into a shared direction: structure, priorities, visual territory, and scope.'],
            ['03', 'Design', 'We develop the identity and interface through a focused series of prototypes and refinements.'],
            ['04', 'Build', 'We implement for real devices, real content, and real constraints — with attention to accessibility and performance.'],
          ].map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
    </>
  )
}
