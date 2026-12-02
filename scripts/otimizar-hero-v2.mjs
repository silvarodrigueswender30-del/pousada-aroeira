import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARQ_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/ARQ-PARIDADE";
const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/public/images/hero";
const ORIG_DIR = path.join(OUT_DIR, "original");

fs.mkdirSync(ORIG_DIR, { recursive: true });

const srcDesk = path.join(ARQ_DIR, "FOTO-HERO-02.jpg");
const srcMob = path.join(ARQ_DIR, "FOTO-HERO-MOBILE.jpg");

fs.copyFileSync(srcDesk, path.join(ORIG_DIR, "FOTO-HERO-02.jpg"));
fs.copyFileSync(srcMob, path.join(ORIG_DIR, "FOTO-HERO-MOBILE.jpg"));

const metaD = await sharp(srcDesk).metadata();
const metaM = await sharp(srcMob).metadata();
console.log("ORIG_DESKTOP:", { width: metaD.width, height: metaD.height });
console.log("ORIG_MOBILE:", { width: metaM.width, height: metaM.height });

async function saveWebpTarget(src, width, outName, startQ = 84) {
  const m = await sharp(src).metadata();
  const height = Math.round((width * m.height) / m.width);
  const outPath = path.join(OUT_DIR, outName);
  let q = startQ;
  let kb = 0;
  // Ajusta qualidade suavemente para ficar próximo da faixa ~200-300 KB sem degradar
  for (let tries = 0; tries < 5; tries++) {
    await sharp(src)
      .resize({ width, height, kernel: sharp.kernel.lanczos3 })
      .webp({ quality: q, effort: 6 })
      .toFile(outPath);
    kb = Math.round((fs.statSync(outPath).size / 1024) * 10) / 10;
    if (kb <= 310 || q <= 66) break;
    q -= 5;
  }
  return { file: outName, width, height, quality: q, kb };
}

const r1 = await saveWebpTarget(srcDesk, 1920, "hero-desktop-1920.webp", 84);
const r2 = await saveWebpTarget(srcDesk, 2560, "hero-desktop-2560.webp", 80);
const r3 = await saveWebpTarget(srcMob, 1080, "hero-mobile-1080.webp", 82);

// Fallback JPG leve (1920px)
const jpgH = Math.round((1920 * metaD.height) / metaD.width);
const jpgPath = path.join(OUT_DIR, "hero-desktop-1920.jpg");
await sharp(srcDesk)
  .resize({ width: 1920, height: jpgH, kernel: sharp.kernel.lanczos3 })
  .jpeg({ quality: 82, progressive: true, mozjpeg: true })
  .toFile(jpgPath);

console.log("WEBP_RESULTS:", JSON.stringify([r1, r2, r3]));
console.log("FALLBACK_JPG:", { width: 1920, height: jpgH, kb: Math.round((fs.statSync(jpgPath).size / 1024) * 10) / 10 });
