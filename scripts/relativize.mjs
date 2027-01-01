// Rewrites root-relative URLs (/about, /_next/...) in the static export to
// relative paths, so the site works when index.html is opened straight from disk.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "out");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const isFile = (rel) => {
  const p = path.join(root, rel);
  return fs.existsSync(p) && fs.statSync(p).isFile();
};

function resolveUrl(urlPath) {
  const clean = urlPath.replace(/^\/+/, "");
  if (clean === "") return "index.html";
  const candidates = [clean, `${clean}.html`, path.posix.join(clean, "index.html")];
  return candidates.find(isFile) ?? null;
}

const attr = /(\s(?:href|src)=")(\/[^"#?]*)/g;
let changed = 0;

for (const file of walk(root).filter((f) => f.endsWith(".html"))) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  const depth = rel.split("/").length - 1;
  const prefix = depth === 0 ? "./" : "../".repeat(depth);
  const html = fs.readFileSync(file, "utf8");
  const next = html.replace(attr, (match, lead, url) => {
    const target = resolveUrl(url);
    return target ? lead + prefix + target : match;
  });
  if (next !== html) {
    fs.writeFileSync(file, next);
    changed++;
  }
}
console.log(`relativize: rewrote ${changed} HTML files in ${root}`);
