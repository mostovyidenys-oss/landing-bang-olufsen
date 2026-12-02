// npm run images: PNG з src/assets/source -> AVIF/WebP/JPG потрібних ширин у src/assets/images
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'src/assets/source';
const OUT = 'src/assets/images';

// ширини для кожного типу картинки (за префіксом імені файлу)
const WIDTHS = [
  [/^hero$/, [1010, 1440, 1920, 2880]],
  [/^banner$/, [640, 1024, 1440]],
  [/^card-.*-sm$/, [280, 560]],
  [/^card-/, [324, 648, 1200]],
  [/^cat-.*-sm$/, [130, 260]],
  [/^cat-/, [288, 498, 996]],
];

fs.mkdirSync(OUT, { recursive: true });

for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith('.png'))) {
  const name = path.parse(file).name;
  const widths = WIDTHS.find(([re]) => re.test(name))?.[1];
  if (!widths) continue;

  for (const width of widths) {
    // прозорі кути заливаємо білим, бо JPG/AVIF без прозорості
    const img = sharp(path.join(SRC, file)).resize({ width }).flatten({ background: '#ffffff' });
    const base = path.join(OUT, `${name}-${width}`);
    await img.clone().avif({ quality: 55 }).toFile(`${base}.avif`);
    await img.clone().webp({ quality: 75 }).toFile(`${base}.webp`);
    await img.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(`${base}.jpg`);
  }
  console.log(`${name}: ${widths.join(', ')}`);
}
