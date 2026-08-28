#!/usr/bin/env node
/**
 * Downloads every image in image-manifest.mjs from the old WordPress site,
 * saves the original into src/assets/images/, and (if `sharp` is installed)
 * also generates a .webp version plus 480w/960w responsive variants.
 *
 * Run once, from the frontend/ folder:
 *   npm run assets:download
 *
 * After this runs, the app no longer depends on rentadrive.in being online.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGE_MANIFEST } from './image-manifest.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'src', 'assets', 'images');

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn('⚠️  "sharp" is not installed — skipping WebP/responsive generation.');
  console.warn('   Run `npm install -D sharp` first if you want optimized variants.\n');
}

function extFromUrl(url) {
  const clean = url.split('?')[0];
  const ext = path.extname(clean).toLowerCase();
  return ext || '.jpg';
}

async function downloadOne({ key, url }) {
  const ext = extFromUrl(url);
  const destOriginal = path.join(OUT_DIR, `${key}${ext}`);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destOriginal, buffer);
  console.log(`✔ ${key}${ext}`);

  if (sharp) {
    const image = sharp(buffer);
    const meta = await image.metadata();

    // Full-size WebP
    await image.clone().webp({ quality: 82 }).toFile(path.join(OUT_DIR, `${key}.webp`));

    // Responsive widths (skip if the source is already smaller)
    for (const w of [480, 960]) {
      if (!meta.width || meta.width > w) {
        await image
          .clone()
          .resize({ width: w })
          .webp({ quality: 82 })
          .toFile(path.join(OUT_DIR, `${key}-${w}w.webp`));
      }
    }
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Downloading ${IMAGE_MANIFEST.length} images to ${OUT_DIR}\n`);

  let failures = 0;
  for (const entry of IMAGE_MANIFEST) {
    try {
      await downloadOne(entry);
    } catch (err) {
      failures++;
      console.error(`✘ ${entry.key} — ${err.message}`);
    }
  }

  console.log(`\nDone. ${IMAGE_MANIFEST.length - failures}/${IMAGE_MANIFEST.length} succeeded.`);
  if (failures > 0) {
    console.log('Re-run the script to retry failed downloads, or fetch those manually.');
    process.exitCode = 1;
  }
}

main();
