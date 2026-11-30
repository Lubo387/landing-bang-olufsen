import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = path.resolve('sources/images');
const outDir = path.resolve('public/assets/images');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const imageConfig = {
  'hero-bg': [640, 1280, 1920, 2880],
  'banner-bg': [640, 960, 1260],
  'product-1': [324],
  'product-2': [324],
  'product-3': [324],
  'category-1': [288, 498],
  'category-2': [288, 498],
  'category-3': [288, 498],
  'category-4': [288, 498],
  'category-5': [288, 498],
  'category-6': [288, 498],
};

async function processImages() {
  const files = fs.readdirSync(srcDir);

  for (const file of files) {
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    const widths = imageConfig[base];

    if (!widths) {
      continue;
    }

    const inputPath = path.join(srcDir, file);
    const isJpegFallback = base === 'hero-bg' || base === 'banner-bg';

    for (const width of widths) {
      const pipeline = sharp(inputPath).resize({ width, withoutEnlargement: true });

      await pipeline
        .clone()
        .avif({ quality: 80 })
        .toFile(path.join(outDir, `${base}-${width}.avif`));

      await pipeline
        .clone()
        .webp({ quality: 82 })
        .toFile(path.join(outDir, `${base}-${width}.webp`));

      if (isJpegFallback) {
        await pipeline
          .clone()
          .jpeg({ quality: 85 })
          .toFile(path.join(outDir, `${base}-${width}.jpg`));
      } else {
        await pipeline
          .clone()
          .png({ compressionLevel: 9 })
          .toFile(path.join(outDir, `${base}-${width}.png`));
      }
    }
  }
}

processImages().catch((err) => {
  console.error(err);
  process.exit(1);
});
