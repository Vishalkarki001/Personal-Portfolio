/**
 * Pre-render every route to static HTML after `vite build`.
 *
 *   vite build                                   -> dist/   (client bundle + template)
 *   vite build --ssr src/entry-server.jsx        -> dist-ssr/entry-server.js
 *   node scripts/prerender.mjs                   -> dist/<route>/index.html, sitemap.xml, robots.txt
 *
 * Result: crawlers (Google, Bing, AI engines) get full HTML with the right
 * <title>, meta, canonical, Open Graph and JSON-LD for each page, and the
 * React app hydrates on top for normal visitors.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { inlineScriptHashes, readVercelHeaders } from "./csp.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => `${SITE_URL}${p === "/" ? "/" : p}`;

function headFor(r) {
  const url = abs(r.path);
  return [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Vishal Karki" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og-image.png" />`,
    `<script type="application/ld+json">${JSON.stringify(r.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

let written = 0;
for (const r of routes) {
  const appHtml = render(r.path);
  const html = template
    .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, `<!-- SEO:START -->\n    ${headFor(r)}\n    <!-- SEO:END -->`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // Preload the hero photo (LCP) on the home page.
  const hero = r.path === "/" && appHtml.match(/src="(\/assets\/pic-[^"]+)"/);
  const finalHtml = hero ? html.replace("<!-- SEO:END -->", `<!-- SEO:END -->\n    <link rel="preload" as="image" href="${hero[1]}" fetchpriority="high" />`) : html;

  const outDir = r.path === "/" ? dist : path.join(dist, r.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), finalHtml);
  written++;
}

// GitHub Pages-style fallback (harmless on Vercel/Netlify).
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));

// sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${abs(r.path)}</loc><lastmod>${today}</lastmod><changefreq>${r.path === "/" ? "weekly" : "monthly"}</changefreq><priority>${r.path === "/" ? "1.0" : r.path === "/services" ? "0.9" : "0.8"}</priority></url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

// Security: the CSP in vercel.json must allow the inline theme script by hash.
const csp = readVercelHeaders(pathToFileURL(root + "/"))["Content-Security-Policy"] || "";
const missing = inlineScriptHashes(template).filter((h) => !csp.includes(h));
if (missing.length) {
  console.error(`\nCSP mismatch: add ${missing.join(" ")} to script-src in vercel.json (the inline script in index.html changed).`);
  process.exit(1);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${written} pages + sitemap.xml + robots.txt`);
