/**
 * Minimal static server for dist/ that behaves like Vercel: clean URLs
 * (/services/x -> services/x/index.html) and the security headers from
 * vercel.json. Use it to QA the production build locally:  npm run serve
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT || 4173);
const cfg = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf", ".json": "application/json", ".ico": "image/x-icon" };

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const safe = path.normalize(clean).replace(/^(\.\.[/\\])+/, "");
  const candidates = [safe, `${safe}.html`, path.join(safe, "index.html")].map((p) => path.join(dist, p));
  return candidates.find((p) => p.startsWith(dist) && fs.existsSync(p) && fs.statSync(p).isFile());
}

http.createServer((req, res) => {
  const file = resolve(req.url || "/");
  for (const rule of cfg.headers || []) {
    const re = new RegExp(`^${rule.source}$`);
    if (re.test(req.url.split("?")[0])) rule.headers.forEach((h) => res.setHeader(h.key, h.value));
  }
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(fs.readFileSync(path.join(dist, "404.html")));
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port} (clean URLs + vercel.json headers)`));
