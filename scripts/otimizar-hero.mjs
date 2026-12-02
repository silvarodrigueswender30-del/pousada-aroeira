import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve(
  "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/ARQ-PARIDADE/FOTO-HERO.png"
);
const OUT_DIR = path.resolve(
  "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/public/images/hero"
);
const ORIG_DIR = path.join(OUT_DIR, "original");

fs.mkdirSync(ORIG_DIR, { recursive: true });
fs.copyFileSync(SRC, path.join(ORIG_DIR, "FOTO-HERO.png"));

const meta = await sharp(SRC).metadata();
console.log("ORIGINAL:", { width: meta.width, height: meta.height, format: meta.format });

const widths = [640, 1024, 1600, 2400];
const results = [];

for (const w of widths) {
  const h = Math.round((w * meta.height) / meta.width);

  const avifPath = path.join(OUT_DIR, `hero-${w}.avif`);
  await sharp(SRC)
    .resize({ width: w, height: h, kernel: sharp.kernel.lanczos3 })
    .avif({ quality: 68, effort: 5 })
    .toFile(avifPath);

  const webpPath = path.join(OUT_DIR, `hero-${w}.webp`);
  await sharp(SRC)
    .resize({ width: w, height: h, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 82 })
    .toFile(webpPath);

  results.push({
    width: w,
    height: h,
    avifKB: Math.round((fs.statSync(avifPath).size / 1024) * 10) / 10,
    webpKB: Math.round((fs.statSync(webpPath).size / 1024) * 10) / 10,
  });
}

// Fallback JPG principal (1600px, dentro da resolução nativa de 1672px)
const jpgPath = path.join(OUT_DIR, "hero-1600.jpg");
const jpgH = Math.round((1600 * meta.height) / meta.width);
await sharp(SRC)
  .resize({ width: 1600, height: jpgH, kernel: sharp.kernel.lanczos3 })
  .jpeg({ quality: 84, progressive: true, mozjpeg: true })
  .toFile(jpgPath);

console.log("GENERATED:", JSON.stringify(results));
console.log("FALLBACK_JPG:", { width: 1600, height: jpgH, kb: Math.round((fs.statSync(jpgPath).size / 1024) * 10) / 10 });
