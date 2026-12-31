// Writes the nginx Content-Security-Policy of the site: scripts must be same-origin files or one of the
// inline scripts of the export, allowed by their SHA-256 hash, so no 'unsafe-inline' is needed.
// The old pages under public/legacy and public/projects have their own headers (deploy/legacy-headers.conf).
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const [outDir, target] = process.argv.slice(2);
if (!outDir || !target) {
  process.stderr.write("usage: node scripts/csp.mjs <export dir> <nginx include file>\n");
  process.exit(1);
}

const legacy = /^(legacy|projects)\//;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (legacy.test(relative(outDir, path).replaceAll("\\", "/") + "/")) return [];
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith(".html") ? [path] : [];
  });
}

const inlineScript = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;
const inlineHandler = /<[^>]+\son[a-z]+=/i;
const hashes = new Set();

for (const file of htmlFiles(outDir)) {
  const html = readFileSync(file, "utf8");
  if (inlineHandler.test(html)) {
    process.stderr.write(`${file} has an inline event handler, which a hash-based policy would block\n`);
    process.exit(1);
  }
  for (const [, body] of html.matchAll(inlineScript)) {
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
}

if (hashes.size === 0) {
  process.stderr.write("no inline scripts found: is the export directory right?\n");
  process.exit(1);
}

const policy = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].sort().join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

writeFileSync(target, `add_header Content-Security-Policy "${policy}" always;\n`);
process.stdout.write(`CSP written with ${hashes.size} inline script hashes\n`);
