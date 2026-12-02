import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ORIG_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/public/images/hero/original";
const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/public/images/hero";
const ART_DIR = "C:/Users/Teste/.gemini/antigravity/brain/b8c85909-ecc1-4772-9750-fad5d8fe4793";

const srcDesk = path.join(ORIG_DIR, "FOTO-HERO-02.jpg");
const srcMob = path.join(ORIG_DIR, "FOTO-HERO-MOBILE.jpg");

// Tratamento fotográfico por pixel:
// - Levanta sombras (curva suave ~ +0.35 a +0.45 EV nas sombras, preservando highlights das janelas)
// - Temperatura levemente quente (+R, +G suave, -B suave)
// - Remove tom azul do céu (pixels onde B > G e B > R são deslocados para verde/oliva da paleta #354638)
async function treatImage(srcPath, targetW) {
  const meta = await sharp(srcPath).metadata();
  const targetH = Math.round((targetW * meta.height) / meta.width);

  const { data, info } = await sharp(srcPath)
    .resize({ width: targetW, height: targetH, kernel: sharp.kernel.lanczos3 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.allocUnsafe(data.length);
  const channels = info.channels;

  for (let i = 0; i < data.length; i += channels) {
    let r = data[i] / 255;
    let g = data[i + 1] / 255;
    let b = data[i + 2] / 255;

    // 1. Levantamento de sombras + exposição (~ +0.38 EV, protegendo altas luzes das janelas)
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const shadowLift = 1 + 0.34 * Math.pow(1 - lum, 1.5);
    const expGain = 1.18 * shadowLift;
    r = Math.min(1, r * expGain);
    g = Math.min(1, g * expGain);
    b = Math.min(1, b * expGain);

    // 2. Remover tom azul-escuro do céu -> dessaturar suavemente para cinza-oliva quente natural
    const blueExcess = b - Math.max(r, g * 0.96);
    if (blueExcess > 0.01) {
      const k = Math.min(1, blueExcess * 4.2);
      const targetR = lum * 0.98;
      const targetG = lum * 1.03;
      const targetB = lum * 0.92;
      r = r * (1 - 0.72 * k) + targetR * (0.72 * k);
      g = g * (1 - 0.72 * k) + targetG * (0.72 * k);
      b = b * (1 - 0.82 * k) + targetB * (0.82 * k);
    }

    // 3. Temperatura levemente quente (acolhimento)
    r = Math.min(1, r * 1.045);
    g = Math.min(1, g * 1.015);
    b = Math.max(0, b * 0.94);

    // 4. Micro-contraste suave sem esmagar pretos (base nunca fica preta pesada)
    const liftFloor = 0.025;
    r = Math.min(1, liftFloor + r * (1 - liftFloor));
    g = Math.min(1, liftFloor + g * (1 - liftFloor));
    b = Math.min(1, liftFloor * 0.85 + b * (1 - liftFloor * 0.85));

    out[i] = Math.round(r * 255);
    out[i + 1] = Math.round(g * 255);
    out[i + 2] = Math.round(b * 255);
  }

  return { buf: out, width: info.width, height: info.height, channels };
}

const d1920 = await treatImage(srcDesk, 1920);
await sharp(d1920.buf, { raw: { width: d1920.width, height: d1920.height, channels: 3 } })
  .webp({ quality: 84, effort: 5 })
  .toFile(path.join(OUT_DIR, "hero-desktop-1920.webp"));
await sharp(d1920.buf, { raw: { width: d1920.width, height: d1920.height, channels: 3 } })
  .jpeg({ quality: 84, progressive: true, mozjpeg: true })
  .toFile(path.join(OUT_DIR, "hero-desktop-1920.jpg"));

const d2560 = await treatImage(srcDesk, 2560);
await sharp(d2560.buf, { raw: { width: d2560.width, height: d2560.height, channels: 3 } })
  .webp({ quality: 80, effort: 5 })
  .toFile(path.join(OUT_DIR, "hero-desktop-2560.webp"));

const m1080 = await treatImage(srcMob, 1080);
await sharp(m1080.buf, { raw: { width: m1080.width, height: m1080.height, channels: 3 } })
  .webp({ quality: 82, effort: 5 })
  .toFile(path.join(OUT_DIR, "hero-mobile-1080.webp"));

// Comparação visual Foto Original vs Foto Tratada (lado a lado)
const cw = 800;
const ch = Math.round((cw * d1920.height) / d1920.width);
const origSmall = await sharp(srcDesk).resize(cw, ch).toBuffer();
const treatSmall = await sharp(path.join(OUT_DIR, "hero-desktop-1920.webp")).resize(cw, ch).toBuffer();
const svg = Buffer.from(
  `<svg width="${cw * 2 + 36}" height="${ch + 56}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#1B241D"/>
    <text x="12" y="28" fill="#D8C9AE" font-family="sans-serif" font-size="16" font-weight="bold">ORIGINAL (FOTO-HERO-02.jpg — céu azulado, sombras escuras)</text>
    <text x="${cw + 24}" y="28" fill="#F5F1E8" font-family="sans-serif" font-size="16" font-weight="bold">TRATADA (+0.38 EV, sombras levantadas, quente, céu puxado p/ verde/oliva)</text>
  </svg>`
);
await sharp(svg)
  .composite([
    { input: origSmall, left: 12, top: 44 },
    { input: treatSmall, left: cw + 24, top: 44 },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.join(ART_DIR, "aroeira-foto-tratada-antes-depois.jpg"));

console.log("TREAT_OK:", {
  d1920KB: Math.round((fs.statSync(path.join(OUT_DIR, "hero-desktop-1920.webp")).size / 1024) * 10) / 10,
  d2560KB: Math.round((fs.statSync(path.join(OUT_DIR, "hero-desktop-2560.webp")).size / 1024) * 10) / 10,
  m1080KB: Math.round((fs.statSync(path.join(OUT_DIR, "hero-mobile-1080.webp")).size / 1024) * 10) / 10,
});
