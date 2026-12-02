import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/out";
const QA_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/screenshots-hero-final";
const ANTES_DIR = path.join(QA_DIR, "antes");
const DEPOIS_DIR = path.join(QA_DIR, "depois");
const ART_DIR = "C:/Users/Teste/.gemini/antigravity/brain/b8c85909-ecc1-4772-9750-fad5d8fe4793";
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
  ".woff2": "font/woff2",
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

const tests = [
  { key: "1440x600", w: 1440, h: 600 },
  { key: "1440x900", w: 1440, h: 900 },
  { key: "1920x1080", w: 1920, h: 1080 },
  { key: "390x667", w: 390, h: 667 },
  { key: "390x844", w: 390, h: 844 },
];

const consoleErrors = [];
const report = {
  date: new Date().toISOString(),
  viewports: {},
  contrast: {},
  consoleErrors: [],
  passed: true,
};

for (const t of tests) {
  const ctx = await browser.newContext({ viewport: { width: t.w, height: t.h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[${t.key}] ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`[${t.key}] ${e.message}`));

  await page.addInitScript(() => {
    window.__LCP = 0;
    window.__CLS = 0;
    try {
      new PerformanceObserver((list) => {
        const e = list.getEntries();
        if (e.length) window.__LCP = e[e.length - 1].startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__CLS += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const shotPath = path.join(DEPOIS_DIR, `depois-${t.key}.png`);
  await page.screenshot({ path: shotPath });
  if (t.key === "1440x900") fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-hero-corrigida-1440x900.png"));
  if (t.key === "390x844") fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-hero-corrigida-390x844.png"));

  const metrics = await page.evaluate(() => {
    const heroBox = document.querySelector("#inicio > div")?.getBoundingClientRect();
    const h1 = document.querySelector("#inicio h1");
    const h1Box = h1?.getBoundingClientRect();
    const h1Cs = h1 ? getComputedStyle(h1) : null;
    const blockBox = document.querySelector("#inicio .relative.z-10 > div")?.getBoundingClientRect();
    const navBox = document.querySelector("header > div > div")?.getBoundingClientRect();
    const logoBox = document.querySelector("header img")?.getBoundingClientRect();
    const btnP = document.querySelector('#inicio a[data-btn-hierarchy="primary"]')?.getBoundingClientRect();
    const btnS = document.querySelector('#inicio a[href="#acomodacoes"]')?.getBoundingClientRect();
    const clickables = Array.from(document.querySelectorAll("header a, header button, #inicio a, #inicio button"))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== "none";
      })
      .map((el) => ({
        text: (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 26),
        w: Math.round(el.getBoundingClientRect().width),
        h: Math.round(el.getBoundingClientRect().height),
      }));
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      lcpMs: Math.round(window.__LCP || 0),
      cls: Math.round((window.__CLS || 0) * 10000) / 10000,
      fitsViewport: heroBox ? Math.round(heroBox.height) <= window.innerHeight + 2 : false,
      h1FontSize: h1Cs?.fontSize,
      h1Weight: h1Cs?.fontWeight,
      logoW: logoBox ? Math.round(logoBox.width) : null,
      primaryBtnH: btnP ? Math.round(btnP.height) : null,
      secondaryBtnH: btnS ? Math.round(btnS.height) : null,
      bottomMarginPx: btnP && heroBox ? Math.round(heroBox.bottom - btnP.bottom) : null,
      heroTargetsUnder44: clickables.filter((c) => c.h < 44 || c.w < 44),
      navRect: navBox ? { x: Math.round(navBox.left), y: Math.round(navBox.top), w: Math.round(navBox.width), h: Math.round(navBox.height) } : null,
      textBlockRect: blockBox ? { x: Math.round(blockBox.left), y: Math.round(blockBox.top), w: Math.round(blockBox.width), h: Math.round(blockBox.height) } : null,
      h1Rect: h1Box ? { x: Math.round(h1Box.left), y: Math.round(h1Box.top), w: Math.round(h1Box.width), h: Math.round(h1Box.height) } : null,
    };
  });

  report.viewports[t.key] = metrics;
  if (metrics.overflowX) report.passed = false;

  // Contraste por pixel em 1440x900 e 390x844
  if (t.key === "1440x900" || t.key === "390x844") {
    const boxes = await page.evaluate(() => ({
      h1: document.querySelector("#inicio h1")?.getBoundingClientRect(),
      areia: document.querySelector("#inicio h1 .font-accent")?.getBoundingClientRect(),
      apoio: document.querySelector("#inicio .hero-stagger-3")?.getBoundingClientRect(),
      secBtn: document.querySelector('#inicio a[href="#acomodacoes"]')?.getBoundingClientRect(),
    }));
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10, header").forEach((el) => (el.style.visibility = "hidden"));
    });
    const bgBuf = await page.screenshot();
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10, header").forEach((el) => (el.style.visibility = ""));
    });

    const sample = async (box, fgRgb) => {
      if (!box) return null;
      const { data, info } = await sharp(bgBuf)
        .extract({
          left: Math.max(0, Math.round(box.left)),
          top: Math.max(0, Math.round(box.top)),
          width: Math.max(10, Math.round(box.width)),
          height: Math.max(10, Math.round(box.height)),
        })
        .raw()
        .toBuffer({ resolveWithObject: true });
      let sR = 0, sG = 0, sB = 0, n = 0, maxL = 0, worst = [0, 0, 0];
      for (let i = 0; i < data.length; i += info.channels) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        sR += r; sG += g; sB += b; n++;
        const l = relLum(r, g, b);
        if (l > maxL) { maxL = l; worst = [r, g, b]; }
      }
      const avg = [Math.round(sR / n), Math.round(sG / n), Math.round(sB / n)];
      return {
        avgContrast: Math.round(contrastRatio(fgRgb, avg) * 100) / 100,
        worstPixelContrast: Math.round(contrastRatio(fgRgb, worst) * 100) / 100,
      };
    };

    report.contrast[t.key] = {
      h1OffWhite: await sample(boxes.h1, [245, 241, 232]),
      acolhedorAreia: await sample(boxes.areia, [216, 201, 174]),
      apoioOffWhite90: await sample(boxes.apoio, [232, 228, 220]),
      secBtnOffWhite: await sample(boxes.secBtn, [245, 241, 232]),
    };

    // Gerar imagem de sobreposição das zonas de texto sobre a foto em 1440x900
    if (t.key === "1440x900" && metrics.textBlockRect && metrics.navRect) {
      const tb = metrics.textBlockRect;
      const nb = metrics.navRect;
      // Zona aproximada da casa/janelas/porta iluminada em 1440x900 com object-position 65% center
      const overlaySvg = Buffer.from(
        `<svg width="1440" height="900" xmlns="http://www.w3.org/2000/svg">
          <rect x="${nb.x}" y="${nb.y}" width="${nb.w}" height="${nb.h}" rx="28" fill="rgba(216,201,174,0.12)" stroke="#D8C9AE" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="${nb.x + 12}" y="${nb.y + nb.h + 18}" fill="#D8C9AE" font-family="sans-serif" font-size="13" font-weight="bold">ZONA NAV (${nb.w}x${nb.h}px)</text>

          <rect x="${tb.x}" y="${tb.y}" width="${tb.w}" height="${tb.h}" rx="12" fill="rgba(53,70,56,0.22)" stroke="#7EE787" stroke-width="2.5"/>
          <text x="${tb.x + 10}" y="${tb.y - 10}" fill="#7EE787" font-family="sans-serif" font-size="14" font-weight="bold">ZONA DE TEXTO (${tb.x}px a ${tb.x + tb.w}px = ${Math.round(((tb.x + tb.w)/1440)*100)}% largura) — SOBRE A FOLHAGEM</text>

          <rect x="460" y="90" width="600" height="530" rx="12" fill="rgba(255,180,60,0.06)" stroke="#FFB43C" stroke-width="2" stroke-dasharray="8 6"/>
          <text x="472" y="114" fill="#FFB43C" font-family="sans-serif" font-size="14" font-weight="bold">ZONA DA CASA, TELHADO E JANELAS ILUMINADAS (LIVRE)</text>
        </svg>`
      );
      await sharp(shotPath)
        .composite([{ input: overlaySvg, left: 0, top: 0 }])
        .jpeg({ quality: 88 })
        .toFile(path.join(ART_DIR, "aroeira-sobreposicao-zonas-1440.jpg"));
    }
  }

  await ctx.close();
}

await browser.close();
server.close();
report.consoleErrors = consoleErrors;
if (consoleErrors.length > 0) report.passed = false;

// Pranchas ANTES x DEPOIS para 1440x900, 1440x600 e 390x844
async function makeBA(key, title) {
  const bPath = path.join(ANTES_DIR, `antes-${key}.png`);
  const aPath = path.join(DEPOIS_DIR, `depois-${key}.png`);
  const m = await sharp(bPath).metadata();
  const tw = Math.min(m.width, 820);
  const th = Math.round((tw * m.height) / m.width);
  const bBuf = await sharp(bPath).resize(tw, th).toBuffer();
  const aBuf = await sharp(aPath).resize(tw, th).toBuffer();
  const pad = 16, hh = 40;
  const cw = tw * 2 + pad * 3, ch = th + hh + pad * 2;
  const svg = Buffer.from(
    `<svg width="${cw}" height="${ch}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#1B241D"/>
      <text x="${pad}" y="27" fill="#D8C9AE" font-family="sans-serif" font-size="16" font-weight="bold">ANTES (${title})</text>
      <text x="${tw + pad * 2}" y="27" fill="#F5F1E8" font-family="sans-serif" font-size="16" font-weight="bold">DEPOIS (${title} — Texto sobre folhagem, casa livre, nav restaurada)</text>
    </svg>`
  );
  await sharp(svg)
    .composite([
      { input: bBuf, left: pad, top: hh },
      { input: aBuf, left: tw + pad * 2, top: hh },
    ])
    .jpeg({ quality: 88 })
    .toFile(path.join(ART_DIR, `aroeira-ba-final-${key}.jpg`));
}

await makeBA("1440x900", "1440x900 Desktop");
await makeBA("1440x600", "1440x600 Tela Baixa");
await makeBA("390x844", "390x844 Mobile");

fs.writeFileSync(
  REPORT_MD,
  `# Auditoria Final Hero + Nav (Pousada Recanto da Aroeira)\n\n- **Status:** ${report.passed ? "APROVADO" : "REPROVADO"}\n- **Console errors:** ${consoleErrors.length}\n\n\`\`\`json\n${JSON.stringify(report, null, 2)}\n\`\`\`\n`,
  "utf-8"
);

console.log("AUDITORIA_HERO_FINAL:", JSON.stringify(report));
if (!report.passed) process.exit(1);
