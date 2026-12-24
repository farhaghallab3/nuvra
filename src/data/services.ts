export interface Service {
  id: string
  number: string
  title: string
  description: string
  suitableFor: string
  includes: string[]
  outcome: string
}

export const services: Service[] = [
  { id: 'development', number: '01', title: 'Custom Website Development', description: 'Fast, expressive websites built around a precise brand and content system.', suitableFor: 'Brands and businesses that need a distinctive, durable digital presence.', includes: ['Technical architecture', 'Responsive implementation', 'CMS-ready content structure', 'Performance optimization'], outcome: 'A polished website that is easy to maintain and designed to grow.' },
  { id: 'landing', number: '02', title: 'Landing Pages', description: 'Focused pages that turn attention into a clear next step.', suitableFor: 'Product launches, campaigns, and new offers.', includes: ['Message hierarchy', 'Page art direction', 'Conversion-focused interactions', 'Analytics-ready structure'], outcome: 'A concise experience with a strong and measurable call to action.' },
  { id: 'ux', number: '03', title: 'UI/UX Design', description: 'Useful interfaces shaped by intent, behavior, and visual clarity.', suitableFor: 'New products and existing experiences that need a clearer direction.', includes: ['Experience mapping', 'Wireframes', 'Interactive prototypes', 'Interface design'], outcome: 'A coherent interface that makes complex decisions feel straightforward.' },
  { id: 'commerce', number: '04', title: 'E-commerce Experiences', description: 'Editorial storefronts with practical, conversion-aware commerce.', suitableFor: 'Independent brands, product studios, and evolving retail businesses.', includes: ['Storefront concept', 'Product experience', 'Checkout flows', 'Responsive catalog'], outcome: 'A distinctive store that stays simple for customers to browse and buy.' },
  { id: 'applications', number: '05', title: 'Dashboards and Web Applications', description: 'Complex tools made legible through thoughtful product systems.', suitableFor: 'Teams that need clear workflows, reporting, or internal tools.', includes: ['User flows', 'Component systems', 'Frontend development', 'Data visualization'], outcome: 'A product interface that reduces friction and supports daily decisions.' },
  { id: 'redesign', number: '06', title: 'Website Redesign', description: 'A fresh visual and structural direction for an existing site.', suitableFor: 'Organizations whose current experience no longer reflects their value.', includes: ['Experience audit', 'Content restructuring', 'Visual redesign', 'Migration guidance'], outcome: 'A stronger, more consistent digital presence built on what already works.' },
  { id: 'maintenance', number: '07', title: 'Deployment and Maintenance', description: 'Reliable launch support and ongoing technical care.', suitableFor: 'Teams that want a production-ready site and a dependable partner.', includes: ['Vercel deployment', 'Domain setup', 'Performance review', 'Content and technical updates'], outcome: 'A stable website that remains fast, secure, and current.' },
]
