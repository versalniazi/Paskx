#!/usr/bin/env node
/**
 * Crawls the running site and verifies every internal link and #anchor.
 * Usage: npm run build && npm start   (in another terminal)
 *        BASE_URL=http://localhost:3000 npm run check:links
 */
const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const seen = new Map(); // path -> html
const queue = ["/"];
const problems = [];
const links = []; // [from, href]

const hrefRe = /<a\b[^>]*\bhref="([^"]+)"/g;
const idRe = /\bid="([^"]+)"/g;

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: "manual" });
  if (res.status >= 300 && res.status < 400) {
    seen.set(path, "");
    continue;
  }
  if (res.status !== 200) {
    problems.push(`${res.status} ${path}`);
    seen.set(path, "");
    continue;
  }
  const type = res.headers.get("content-type") || "";
  const html = type.includes("text/html") ? await res.text() : "";
  seen.set(path, html);
  for (const [, raw] of html.matchAll(hrefRe)) {
    const href = raw.replace(/&amp;/g, "&");
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    links.push([path, href]);
    const clean = href.split("#")[0].split("?")[0] || path;
    if (!seen.has(clean) && !queue.includes(clean)) queue.push(clean);
  }
}

for (const [from, href] of links) {
  const [rawPath, hash] = href.split("#");
  const target = rawPath.split("?")[0] || from;
  if (!hash) continue;
  const html = seen.get(target) || "";
  const ids = new Set([...html.matchAll(idRe)].map((m) => m[1]));
  if (!ids.has(hash)) problems.push(`Missing anchor #${hash} on ${target} (linked from ${from})`);
}

console.log(`Checked ${seen.size} URLs and ${links.length} internal links.`);
if (problems.length) {
  console.error("Problems found:\n" + [...new Set(problems)].map((p) => "  - " + p).join("\n"));
  process.exit(1);
}
console.log("All internal links and anchors OK.");
