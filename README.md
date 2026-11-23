# Vishal Karki — Portfolio

Personal portfolio + 20 SEO landing pages for freelance work, built with React 18, Vite 5, Tailwind CSS, Framer Motion and React Router.
Live at https://vishalkarki001.vercel.app

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # client build + SSR build + pre-render every route into dist/
npm run serve      # serve dist/ like Vercel does (clean URLs + the security headers from vercel.json)
npm run lint
```

## How the SEO pages work

- `src/data/services.js` — the 20 service landing pages (title, meta, copy, FAQs, timeline, related work).
  Add an object here and a new page, sitemap entry and structured data appear automatically.
- `src/data/projects.js` — projects shown on the home page and as "related work" on service pages.
- `src/data/site.js` — your name, email, WhatsApp number, optional calendar link, site URL.
- `src/pages/ServicePage.jsx` — the landing page template. `src/pages/ServicesIndex.jsx` — `/services`.
- `scripts/prerender.mjs` — after `vite build`, renders every route to static HTML (`dist/services/<slug>/index.html`)
  with its own `<title>`, meta description, canonical, Open Graph tags and JSON-LD (Service, FAQPage,
  BreadcrumbList, HowTo), then writes `sitemap.xml` and `robots.txt`. The React app hydrates on top.
- `public/og-image.png` — social share image. `public/favicon.svg` — favicon.

## Design & motion

Apple-style: system font stack (SF Pro on Apple devices), plain bold headings, soft alternating
section backgrounds, large-radius cards and a single orange accent. Motion lives in
`src/component/motion.jsx` (FadeUp / Stagger / TextReveal / Magnetic / Tilt / Parallax / SpotlightGrid /
ScrollProgress). Hero entrances are CSS keyframes (`.anim-up`, `.word-in`) so the first paint never waits
for JavaScript, and everything respects `prefers-reduced-motion`.

## Security

- `vercel.json` sends a Content-Security-Policy (inline theme script allowed by hash; the build fails if
  the hash no longer matches), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, HSTS and COOP.
- The contact form posts to Getform with `fetch`, has a honeypot field, client-side validation and length
  limits. There is no database or server code in this repo, so there is no SQL surface.
- `npm audit`: remaining advisories are dev-only (esbuild via Vite 5) or need React Router 7 (breaking);
  neither affects the shipped static site.

Deployment: Vercel runs `npm run build` and serves `dist/`. `vercel.json` enables clean URLs
(`/services/react-developer` → `services/react-developer/index.html`).

## Routes

| Route | Page |
| --- | --- |
| `/` | Home (hero, about, skills, services, projects, contact) |
| `/services` | Index of all services |
| `/services/<slug>` | One landing page per service (20) |
