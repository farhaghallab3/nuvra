# NUVRA

NUVRA is an independent digital studio portfolio for custom websites, landing pages, UI/UX, e-commerce, dashboards, and web applications. The site presents selected work, studio capabilities, and project case studies.

## Technology

- React 19 and TypeScript
- Vite
- React Router
- Framer Motion
- Lucide icons
- Locally bundled DM Sans and Instrument Serif fonts

## Setup and commands

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Run the production TypeScript check and build, lint the source, or preview the production build:

```sh
npm run build
npm run lint
npm run preview
```

## Project structure

```text
src/
  components/       Shared layout, portfolio, and SEO components
  config/           Studio name, contact channels, and canonical site URL
  data/             Project and service content
  pages/            Home, Work, project details, Services, Studio, and Contact
  types/            Shared TypeScript types
  utils/            Small shared helpers
public/
  images/projects/  Designed covers and project screenshots
```

Project detail routes use `/work/:slug` and are rendered from the project data. Vercel rewrites these routes to the single-page app entry point so direct visits and refreshes work.

## Adding a project

1. Add the project to `src/data/projects.ts` with a unique `id` and `slug`, accurate descriptions, category, status, and verified live URL if available.
2. Add a designed cover under `public/images/projects/` and set both `thumbnail` and `coverImage` to its root-relative path. Covers are used on Home, Work, and the project detail hero.
3. Add genuine screenshots to the same asset folder and list them in `gallery`. Use `wide` for 16:10 desktop captures, `landscape` for 4:3 captures, and `portrait` for mobile or tall screens. Write descriptive alt text. Keep the case-study cover separate from these screenshots.
4. For private projects, use only approved, redacted assets. Do not add credentials or imply that a private system is publicly accessible.

The Work filters and related-project links are derived from the project data. The homepage selects projects marked `featured`.

## Contact configuration

Edit `src/config/site.ts` to configure the studio name, real email address, WhatsApp number, display format, and canonical site URL. Email and WhatsApp values are intentionally blank until real studio contact details are supplied; the site hides unconfigured contact links and inquiry forms rather than publishing placeholders.

For WhatsApp, set `whatsappNumber` to the country code and number using digits only, and set `whatsappDisplay` to the readable format shown on the site. Project inquiry messages include the selected project name. If the production domain changes, update `siteUrl`, the canonical and Open Graph URLs in `index.html`, `public/sitemap.xml`, and the sitemap URL in `public/robots.txt`.

## Vercel

Import the repository into Vercel and use the standard Vite settings: `npm run build` as the build command and `dist` as the output directory. `vercel.json` contains the SPA rewrite required for nested React Router routes. No deployment is performed by the local build.

## Known limitations

- Studio email and WhatsApp details have not been provided, so direct inquiries are not currently enabled.
- Keystone CRM is a private workspace. Its case study uses only the existing approved redacted screenshots; no login or private account data is included.
- Project content and assets are maintained in source files; there is no CMS or admin interface.
