/**
 * Writes the AVIF copies that src/components/Photo.tsx offers for display.
 * The JPEGs stay the source of truth: the analyser reads the samples from them.
 *
 * Colour is the product here, so the copies keep the ICC profile (two of the
 * portraits are Adobe RGB and look dull without it) and full chroma.
 * Re-run after changing a photo:  node tools/make-photo-variants.mjs
 */
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

// Keep in step with WIDTHS in src/components/Photo.tsx.
const FOLDERS = { samples: [200, 340, 510, 640], photos: [480, 640] };

for (const [folder, widths] of Object.entries(FOLDERS)) {
  const source = `public/${folder}`;
  mkdirSync(`${source}/v`, { recursive: true });
  for (const file of readdirSync(source).filter((name) => name.endsWith('.jpg'))) {
    for (const width of widths) {
      await sharp(`${source}/${file}`)
        .resize({ width })
        .keepIccProfile()
        .avif({ quality: 80, effort: 6, chromaSubsampling: '4:4:4' })
        .toFile(`${source}/v/${file.replace('.jpg', `-${width}.avif`)}`);
    }
  }
}
