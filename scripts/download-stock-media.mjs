/**
 * Downloads the stock photos and videos referenced in src/content/stock.ts into
 * public/media/stock and records them in src/content/stock-local.json, so the site serves
 * its own copies (faster, nothing loads from Unsplash or Mixkit). Rebuild afterwards.
 *
 *   npm run media:download          photos and videos (videos add roughly 100–200 MB)
 *   npm run media:photos            photos only (about 15 MB); videos keep streaming from Mixkit
 *
 * Re-running skips files that are already there. Keep the downloaded files in the repo you
 * deploy from (they are ordinary files in public/).
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const photosOnly = process.argv.includes("--photos-only");
const root = path.resolve(import.meta.dirname, "..");
const src = await readFile(path.join(root, "src/content/stock.ts"), "utf8");
const outDir = path.join(root, "public/media/stock");
const manifestPath = path.join(root, "src/content/stock-local.json");
await mkdir(outDir, { recursive: true });

const unique = (xs) => [...new Set(xs)];
const photos = unique([...src.matchAll(/u\("([0-9a-f-]+)"/g)].map((m) => `https://images.unsplash.com/photo-${m[1]}`));
const vids = unique([...src.matchAll(/mk\((\d+)/g)].map((m) => m[1])).flatMap((id) => [360, 720].map((r) => `https://assets.mixkit.co/videos/${id}/${id}-${r}.mp4`));

let manifest = {};
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  manifest = {};
}

const exists = (p) =>
  access(p).then(
    () => true,
    () => false,
  );

let saved = 0;
let skipped = 0;
let failed = 0;
for (const url of photosOnly ? photos : [...photos, ...vids]) {
  const isVid = url.endsWith(".mp4");
  const name = isVid ? `video-${path.basename(url)}` : `${url.split("photo-")[1]}.jpg`;
  const file = path.join(outDir, name);
  if (manifest[url] && (await exists(file))) {
    skipped++;
    continue;
  }
  const fetchUrl = isVid ? url : `${url}?auto=format&fit=crop&w=1600&q=75&fm=jpg`;
  try {
    const res = await fetch(fetchUrl);
    if (!res.ok || !res.body) throw new Error(String(res.status));
    await pipeline(Readable.fromWeb(res.body), createWriteStream(file));
    manifest[url] = `/media/stock/${name}`;
    saved++;
    console.log("✓", name);
  } catch (e) {
    failed++;
    console.warn("✗", url, e.message);
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestPath, JSON.stringify(sorted, null, 2) + "\n");
console.log(`\n${saved} saved, ${skipped} already there, ${failed} failed. ${Object.keys(sorted).length} files in use. Rebuild the site to serve them.`);
