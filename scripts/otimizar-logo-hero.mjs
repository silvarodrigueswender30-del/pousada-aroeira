import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/ARQ-PARIDADE/LOGO-SEMFUNDO-BRANCA.png";
const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/public/brand";
const ORIG_DIR = path.join(OUT_DIR, "original");

fs.mkdirSync(ORIG_DIR, { recursive: true });
fs.copyFileSync(SRC, path.join(ORIG_DIR, "LOGO-SEMFUNDO-BRANCA.png"));

const origMeta = await sharp(SRC).metadata();
const trimmedBuf = await sharp(SRC).trim({ threshold: 10 }).toBuffer();
const trimMeta = await sharp(trimmedBuf).metadata();

console.log("ORIG:", { width: origMeta.width, height: origMeta.height });
console.log("TRIMMED:", { width: trimMeta.width, height: trimMeta.height });

// @1x (altura 88px) e @2x (altura 176px) em WebP e PNG
for (const [suffix, h] of [["1x", 88], ["2x", 176]]) {
  const w = Math.round((h * trimMeta.width) / trimMeta.height);
  await sharp(trimmedBuf)
    .resize({ height: h, width: w, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, lossless: false, alphaQuality: 100 })
    .toFile(path.join(OUT_DIR, `logo-branca-hero-${suffix}.webp`));
  await sharp(trimmedBuf)
    .resize({ height: h, width: w, kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, `logo-branca-hero-${suffix}.png`));
  console.log(`GEN_${suffix}:`, {
    width: w,
    height: h,
    webpKB: Math.round((fs.statSync(path.join(OUT_DIR, `logo-branca-hero-${suffix}.webp`)).size / 1024) * 10) / 10,
    pngKB: Math.round((fs.statSync(path.join(OUT_DIR, `logo-branca-hero-${suffix}.png`)).size / 1024) * 10) / 10,
  });
}
