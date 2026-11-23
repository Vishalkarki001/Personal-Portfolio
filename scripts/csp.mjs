/**
 * Content-Security-Policy helpers shared by the build check and the local server.
 * The inline theme script in index.html is allowed by hash, so if you edit that
 * script, run `npm run build` and copy the new hash into vercel.json.
 */
import fs from "node:fs";
import crypto from "node:crypto";

export function inlineScriptHashes(html) {
  const hashes = [];
  const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) {
    const body = match[1];
    if (!body.trim() || /type="application\/ld\+json"/i.test(match[0])) continue;
    hashes.push(`'sha256-${crypto.createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  return hashes;
}

export function readVercelHeaders(root) {
  const cfg = JSON.parse(fs.readFileSync(new URL("vercel.json", root), "utf8"));
  const all = (cfg.headers || []).find((h) => h.source === "/(.*)")?.headers || [];
  return Object.fromEntries(all.map((h) => [h.key, h.value]));
}
