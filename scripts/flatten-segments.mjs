// Next 16 static export writes segment-prefetch payloads as nested folders
// (`__next.X/contact/__PAGE__.txt`) while the client requests dot-joined names
// (`__next.X.contact.__PAGE__.txt`). Write the flat aliases so prefetches don't 404
// on plain static hosts (Cloudflare Pages / Workers Static Assets).
import { cp, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const root = join(process.cwd(), "out");
let count = 0;

async function walkSegments(dir, prefix, base) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    const flat = `${prefix}.${name}`;
    if ((await stat(p)).isDirectory()) await walkSegments(p, flat, base);
    else {
      await cp(p, join(base, flat));
      count++;
    }
  }
}

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if (!(await stat(p)).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) await walkSegments(p, name, dir);
    else await walk(p);
  }
}

await walk(root);
console.log(`flatten-segments: wrote ${count} alias file(s)`);
