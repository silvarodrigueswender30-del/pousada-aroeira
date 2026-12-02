import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const SITE_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site";
const OUT_DIR = path.join(SITE_DIR, "out");
const QA_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/screenshots-ajuste-hero";
const ANTES_DIR = path.join(QA_DIR, "antes");
const DEPOIS_DIR = path.join(QA_DIR, "depois");
const ARTIFACT_DIR = "C:/Users/Teste/.gemini/antigravity/brain/b8c85909-ecc1-4772-9750-fad5d8fe4793";
const REPORT_MD = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/AUDITORIA-ULTIMA.md";

fs.mkdirSync(DEPOIS_DIR, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const u = (req.url || "/").split("?")[0];
      let f = path.join(OUT_DIR, u === "/" ? "index.html" : u);
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(OUT_DIR, "index.html");
      res.writeHead(200, { "Content-Type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

function relLum(r, g, b) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}
function contrastRatio(rgb1, rgb2) {
  const l1 = relLum(...rgb1);
  const l2 = relLum(...rgb2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const { server, port } = await startServer();
const url = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const consoleErrors = [];
const viewports = [
  [1920, 1080],
  [1440, 900],
  [768, 1024],
  [390, 844],
  [375, 812],
];

const metrics = {
  date: new Date().toISOString(),
  viewports: {},
  lcpMs: {},
  cls: {},
  heroContrast: {},
  consoleErrors: [],
  passed: true,
};

for (const [w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(`[${w}] ${m.text()}`);
  });
  page.on("pageerror", (e) => consoleErrors.push(`[${w}] ${e.message}`));

  // Observers para LCP e CLS reais
  await page.addInitScript(() => {
    window.__LCP = 0;
    window.__CLS = 0;
    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length) window.__LCP = entries[entries.length - 1].startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (!e.hadRecentInput) window.__CLS += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);

  // Screenshot do Hero (above the fold)
  const heroShot = path.join(DEPOIS_DIR, `hero-depois-${w}.png`);
  await page.screenshot({ path: heroShot });

  // Medir contraste real por pixel atrás do H1 e do parágrafo do Hero (1440 e 390)
  if (w === 1440 || w === 390) {
    const boxes = await page.evaluate(() => {
      const h1 = document.querySelector("#inicio h1")?.getBoundingClientRect();
      const p = document.querySelector("#inicio p.hero-meta:nth-of-type(2)")?.getBoundingClientRect();
      return { h1, p };
    });

    // Para medir o fundo real atrás do texto, ocultamos temporariamente o texto e tiramos screenshot só da foto+gradiente
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10").forEach((el) => (el.style.visibility = "hidden"));
    });
    const bgBuf = await page.screenshot();
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10").forEach((el) => (el.style.visibility = ""));
    });

    const sampleContrast = async (box, fgRgb) => {
      if (!box) return null;
      const left = Math.max(0, Math.round(box.left));
      const top = Math.max(0, Math.round(box.top));
      const width = Math.max(10, Math.round(box.width));
      const height = Math.max(10, Math.round(box.height));
      const { data, info } = await sharp(bgBuf)
        .extract({ left, top, width, height })
        .raw()
        .toBuffer({ resolveWithObject: true });
      let sumR = 0, sumG = 0, sumB = 0, n = 0;
      let maxLum = 0;
      let worstRgb = [0, 0, 0];
      for (let i = 0; i < data.length; i += info.channels) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        sumR += r; sumG += g; sumB += b; n++;
        const lum = relLum(r, g, b);
        if (lum > maxLum) {
          maxLum = lum;
          worstRgb = [r, g, b];
        }
      }
      const avgRgb = [Math.round(sumR / n), Math.round(sumG / n), Math.round(sumB / n)];
      return {
        avgBg: avgRgb,
        avgContrast: Math.round(contrastRatio(fgRgb, avgRgb) * 100) / 100,
        worstPixelContrast: Math.round(contrastRatio(fgRgb, worstRgb) * 100) / 100,
      };
    };

    metrics.heroContrast[w] = {
      h1OffWhite: await sampleContrast(boxes.h1, [245, 241, 232]),
      h1Areia: await sampleContrast(boxes.h1, [216, 201, 174]),
      paragraphOffWhite: await sampleContrast(boxes.p, [245, 241, 232]),
    };
  }

  // Verificar layout, alinhamento, fundo branco, imagem hero e ausência de rótulo provisório
  const info = await page.evaluate(() => {
    const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
    const heroBox = document.querySelector("#inicio > div")?.getBoundingClientRect();
    const acoBox = document.querySelector("#acomodacoes .aroeira-shell > div")?.getBoundingClientRect();
    const ctaBox = document.querySelector("section:has(#wa-cat) .aroeira-shell > div")?.getBoundingClientRect();
    const footBox = document.querySelector("footer > div")?.getBoundingClientRect();
    const heroImg = document.querySelector("#inicio img.hero-photo-img");
    const brokenImgs = Array.from(document.querySelectorAll("img"))
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.src);
    const hasProvisionalHeroLabel = (document.querySelector("#inicio")?.innerText || "").includes("FOTO:");
    const forbidden = ["[A CONFIRMAR]", "Fonte:", "Foto não enviada"].filter((t) =>
      document.body.innerText.includes(t)
    );
    return {
      htmlBg,
      bodyBg,
      overflowX,
      heroRect: heroBox ? { left: Math.round(heroBox.left), right: Math.round(window.innerWidth - heroBox.right), width: Math.round(heroBox.width), height: Math.round(heroBox.height) } : null,
      acoRect: acoBox ? { left: Math.round(acoBox.left), right: Math.round(window.innerWidth - acoBox.right), width: Math.round(acoBox.width) } : null,
      ctaRect: ctaBox ? { left: Math.round(ctaBox.left), right: Math.round(window.innerWidth - ctaBox.right), width: Math.round(ctaBox.width) } : null,
      footRect: footBox ? { left: Math.round(footBox.left), right: Math.round(window.innerWidth - footBox.right), width: Math.round(footBox.width) } : null,
      heroCurrentSrc: heroImg ? heroImg.currentSrc : null,
      heroNaturalWidth: heroImg ? heroImg.naturalWidth : 0,
      brokenImgs,
      hasProvisionalHeroLabel,
      forbidden,
      lcp: Math.round(window.__LCP || 0),
      cls: Math.round((window.__CLS || 0) * 10000) / 10000,
    };
  });

  metrics.viewports[w] = info;
  metrics.lcpMs[w] = info.lcp;
  metrics.cls[w] = info.cls;

  // Full page screenshot nos viewports pedidos (375, 768, 1440, 1920)
  if ([375, 768, 1440, 1920].includes(w)) {
    await page.screenshot({ path: path.join(DEPOIS_DIR, `full-depois-${w}.png`), fullPage: true });
  }

  // Capturar 3 seções com o novo fundo branco em 1440px (Acomodações, Estadia/Acordeão, Localização)
  if (w === 1440) {
    for (const [secId, fname] of [
      ["#acomodacoes", "secao-acomodacoes-1440.png"],
      ["#estadia", "secao-estadia-1440.png"],
      ["#localizacao", "secao-localizacao-1440.png"],
    ]) {
      const el = await page.$(secId);
      if (el) await el.screenshot({ path: path.join(DEPOIS_DIR, fname) });
    }
  }

  await ctx.close();
}

await browser.close();
server.close();

metrics.consoleErrors = consoleErrors;

// Avaliar critérios de aprovação
for (const [w, v] of Object.entries(metrics.viewports)) {
  if (v.overflowX || v.brokenImgs.length > 0 || v.hasProvisionalHeroLabel || v.forbidden.length > 0) {
    metrics.passed = false;
  }
  if (v.bodyBg !== "rgb(255, 255, 255)") metrics.passed = false;
}
if (consoleErrors.length > 0) metrics.passed = false;

// Montar colagens ANTES vs DEPOIS para 1920, 1440, 768 e 390
async function makeBeforeAfter(w, label) {
  const beforePath = path.join(ANTES_DIR, `hero-antes-${w}.png`);
  const afterPath = path.join(DEPOIS_DIR, `hero-depois-${w}.png`);
  const bMeta = await sharp(beforePath).metadata();
  const targetW = Math.min(bMeta.width, 960);
  const targetH = Math.round((targetW * bMeta.height) / bMeta.width);
  const bBuf = await sharp(beforePath).resize(targetW, targetH).toBuffer();
  const aBuf = await sharp(afterPath).resize(targetW, targetH).toBuffer();
  const pad = 20;
  const headerH = 44;
  const canvasW = targetW * 2 + pad * 3;
  const canvasH = targetH + headerH + pad * 2;
  const svgHeader = Buffer.from(
    `<svg width="${canvasW}" height="${canvasH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#1E2720"/>
      <text x="${pad}" y="30" fill="#D8C9AE" font-family="sans-serif" font-size="18" font-weight="bold">ANTES (${label})</text>
      <text x="${targetW + pad * 2}" y="30" fill="#F5F1E8" font-family="sans-serif" font-size="18" font-weight="bold">DEPOIS (${label} — Full-bleed + FOTO-HERO + Branco #FFFFFF)</text>
    </svg>`
  );
  const out = path.join(QA_DIR, `antes-depois-hero-${w}.jpg`);
  await sharp(svgHeader)
    .composite([
      { input: bBuf, left: pad, top: headerH },
      { input: aBuf, left: targetW + pad * 2, top: headerH },
    ])
    .jpeg({ quality: 88 })
    .toFile(out);
  fs.copyFileSync(out, path.join(ARTIFACT_DIR, `aroeira-antes-depois-hero-${w}.jpg`));
}

await makeBeforeAfter(1920, "1920px Desktop Wide");
await makeBeforeAfter(1440, "1440px Desktop");
await makeBeforeAfter(768, "768px Tablet");
await makeBeforeAfter(390, "390px Mobile");

// Montar prancha das 3 seções com o novo fundo branco
const secFiles = ["secao-acomodacoes-1440.png", "secao-estadia-1440.png", "secao-localizacao-1440.png"];
const resizedSecs = [];
let totalH = 24;
for (const sf of secFiles) {
  const p = path.join(DEPOIS_DIR, sf);
  const m = await sharp(p).metadata();
  const rw = 1200;
  const rh = Math.round((rw * m.height) / m.width);
  resizedSecs.push({ buf: await sharp(p).resize(rw, rh).toBuffer(), w: rw, h: rh });
  totalH += rh + 24;
}
const secOut = path.join(QA_DIR, "secoes-fundo-branco-1440.jpg");
let curY = 24;
const composites = resizedSecs.map((item) => {
  const c = { input: item.buf, left: 24, top: curY };
  curY += item.h + 24;
  return c;
});
await sharp({
  create: { width: 1248, height: totalH, channels: 3, background: { r: 235, g: 231, b: 223 } },
})
  .composite(composites)
  .jpeg({ quality: 88 })
  .toFile(secOut);
fs.copyFileSync(secOut, path.join(ARTIFACT_DIR, "aroeira-secoes-fundo-branco.jpg"));

// Atualizar AUDITORIA-ULTIMA.md
const md = `# Auditoria Fase 2 (Ajuste Hero + Fundo Branco) — Pousada Recanto da Aroeira

- **Data:** ${metrics.date}
- **Status:** ${metrics.passed ? "APROVADO (0 pendências críticas)" : "REPROVADO"}
- **Console errors:** ${metrics.consoleErrors.length}
- **LCP medido (local):** Mobile 390px = \`${metrics.lcpMs[390]} ms\` | Desktop 1440px = \`${metrics.lcpMs[1440]} ms\`
- **CLS medido:** Mobile 390px = \`${metrics.cls[390]}\` | Desktop 1440px = \`${metrics.cls[1440]}\`

\`\`\`json
${JSON.stringify(metrics, null, 2)}
\`\`\`
`;
fs.writeFileSync(REPORT_MD, md, "utf-8");

console.log("AUDITORIA_AJUSTE_OK:", JSON.stringify({
  passed: metrics.passed,
  lcpMs: metrics.lcpMs,
  cls: metrics.cls,
  heroContrast: metrics.heroContrast,
  consoleErrors: metrics.consoleErrors,
  alignment1440: {
    hero: metrics.viewports[1440].heroRect,
    aco: metrics.viewports[1440].acoRect,
    cta: metrics.viewports[1440].ctaRect,
    foot: metrics.viewports[1440].footRect,
  },
  alignment1920: {
    hero: metrics.viewports[1920].heroRect,
    aco: metrics.viewports[1920].acoRect,
    foot: metrics.viewports[1920].footRect,
  },
  heroSrc1440: metrics.viewports[1440].heroCurrentSrc,
  bodyBg1440: metrics.viewports[1440].bodyBg,
}));
if (!metrics.passed) process.exit(1);
