# Purav Kamboj — Systems Engineer & B2B Product Builder

Personal portfolio for **Purav Kamboj**, live at **[puravkamboj.com](https://puravkamboj.com)**.

Showcases multi-tenant ERPs, operational automation, custom CRMs, white-label backend work, and applied computer vision systems — backed by detailed 6-section case studies covering problem context, stakeholder trade-offs, system architecture, and outcomes.

## Tech Stack

- **Framework:** React 18 + Vite 5 (with build-time SSR prerendering for all 9 routes)
- **Styling:** Tailwind CSS 3 (`#111113` + `#f2b544`)
- **Motion & Scroll:** Framer Motion + lazy-loaded desktop-only Lenis smooth scroll
- **Icons:** Lucide React
- **Hosting & Headers:** Netlify (`netlify.toml`)

## Local Development

```bash
npm install
npm run dev
```

Build & prerender all 9 routes + auto-update `sitemap.xml`:

```bash
npm run build
```

## Structure

- `src/components/` — Page sections (`Nav`, `Hero`, `ProjectsGrid`, `ProjectCard`, `ProjectModal`, `Process`, `About`, `Education`, `FAQ`, `Contact`, `DetailPage`)
- `src/data/projects.js` — Summary cards and walkthrough metadata for all 5 projects
- `src/data/caseStudies.js` — Detailed 6-section case studies for all 5 `/projects/<slug>/` routes
- `src/data/services.js` — Capability & engagement landing pages
- `src/data/seoRoutes.js` — Per-route metadata, canonicals, and JSON-LD schemas
- `scripts/prerender.mjs` & `src/entry-server.jsx` — Build-time SSR prerendering & `sitemap.xml` generation
- `public/` — Static assets, favicons (`favicon.ico`, PNGs, SVG), `robots.txt`, `sitemap.xml`, `og-preview.png`, `Purav_Kamboj_Resume_Light.pdf`, and `resume.pdf`
- `index.html` — Base HTML metadata, Open Graph / X tags, and JSON-LD schema

## Contact

- **Website:** https://puravkamboj.com
- **Email:** purav@puravkamboj.com
- **LinkedIn:** https://linkedin.com/in/puravkamboj
- **GitHub:** https://github.com/puravkamboj
