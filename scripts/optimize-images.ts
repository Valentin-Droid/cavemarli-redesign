/**
 * Script d'optimisation des images
 * Génère des variantes WebP et AVIF pour toutes les images
 *
 * Usage: npm run optimize-images
 */

import { readdir } from "fs/promises";
import { join } from "path";

// TODO: Installer sharp avec: npm install --save-dev sharp
// import sharp from 'sharp';

const IMAGE_DIRS = {
  hero: { widths: [1920, 1280, 768, 480], quality: { webp: 80, avif: 75, jpeg: 85 } },
  banners: { widths: [1280, 768, 480], quality: { webp: 80, avif: 75, jpeg: 85 } },
  products: { widths: [600, 400, 300], quality: { webp: 80, avif: 75, jpeg: 85 } },
  categories: { widths: [200, 150], quality: { webp: 80, avif: 75, jpeg: 85 } },
  branding: { widths: [512, 192, 180, 48, 32, 16], quality: { webp: 90, avif: 85, jpeg: 90 } },
};

async function optimizeImage(
  sourcePath: string,
  _targetDir: string,
  _config: typeof IMAGE_DIRS.hero
) {
  const filename = sourcePath
    .split("/")
    .pop()
    ?.replace(/\.(jpg|jpeg|png)$/, "");

  console.log(`Optimisation de ${filename}...`);

  // TODO: Décommenter quand sharp est installé
  /*
  for (const width of config.widths) {
    // WebP
    await sharp(sourcePath)
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: config.quality.webp })
      .toFile(join(targetDir, `${filename}-${width}w.webp`));

    // AVIF
    await sharp(sourcePath)
      .resize(width, null, { withoutEnlargement: true })
      .avif({ quality: config.quality.avif })
      .toFile(join(targetDir, `${filename}-${width}w.avif`));

    console.log(`  ✓ ${filename}-${width}w généré`);
  }
  */
}

async function scanDirectory(dir: string) {
  const entries = await readdir(dir, { withFileTypes: true });
  const images: string[] = [];

  for (const entry of entries) {
    if (entry.isFile() && /\.(jpg|jpeg|png)$/i.test(entry.name)) {
      images.push(join(dir, entry.name));
    }
  }

  return images;
}

async function main() {
  const baseDir = join(process.cwd(), "public", "images");

  console.log("🚀 Démarrage optimisation des images...\n");

  for (const [dirName, config] of Object.entries(IMAGE_DIRS)) {
    const dirPath = join(baseDir, dirName);

    try {
      const images = await scanDirectory(dirPath);

      if (images.length === 0) {
        console.log(`⚠️  Aucune image dans ${dirName}/`);
        continue;
      }

      console.log(`📁 ${dirName}/ - ${images.length} image(s)`);

      for (const imagePath of images) {
        await optimizeImage(imagePath, dirPath, config);
      }

      console.log("");
    } catch (error) {
      console.error(`❌ Erreur dans ${dirName}/:`, error);
    }
  }

  console.log("✅ Optimisation terminée !");
  console.log("\n💡 Note: Pour activer l'optimisation, installez sharp:");
  console.log("   npm install --save-dev sharp");
  console.log("   puis décommentez le code dans scripts/optimize-images.ts");
}

main().catch(console.error);
