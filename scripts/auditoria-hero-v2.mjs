import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/out";
const QA_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/screenshots-hero-v2";
const ART_DIR = "C:/Users/Teste/.gemini/antigravity/brain/b8c85909-ecc1-4772-9750-fad5d8fe4793";
const REPORT_MD = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/AUDITORIA-ULTIMA.md";

fs.mkdirSync(QA_DIR, { recursive: true });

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

// Listar fontes .woff2 self-hosted geradas no build
const mediaDir = path.join(OUT_DIR, "_next", "static", "media");
const woff2Files = fs.existsSync(mediaDir)
  ? fs.readdirSync(mediaDir).filter((f) => f.endsWith(".woff2")).map((f) => ({
      file: f,
      kb: Math.round((fs.statSync(path.join(mediaDir, f)).size / 1024) * 10) / 10,
    }))
  : [];

const { server, port } = await startServer();
const url = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const viewports = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [768, 1024],
  [390, 844],
];

const consoleErrors = [];
const report = {
  date: new Date().toISOString(),
  woff2Count: woff2Files.length,
  woff2TotalKB: Math.round(woff2Files.reduce((a, b) => a + b.kb, 0) * 10) / 10,
  viewports: {},
  heroContrast: {},
  consoleErrors: [],
  passed: true,
};

for (const [w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[${w}] ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`[${w}] ${e.message}`));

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

  const shotPath = path.join(QA_DIR, `hero-v2-${w}.png`);
  await page.screenshot({ path: shotPath });

  if (w === 1440) fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-hero-v2-1440.png"));
  if (w === 390) fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-hero-v2-390.png"));
  if (w === 768) fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-hero-v2-768.png"));

  // Medição real de contraste por pixel (1440 e 390)
  if (w === 1440 || w === 390) {
    const boxes = await page.evaluate(() => {
      const h1 = document.querySelector("#inicio h1")?.getBoundingClientRect();
      const p = document.querySelector("#inicio p.hero-meta:nth-of-type(2)")?.getBoundingClientRect();
      return { h1, p };
    });
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10").forEach((el) => (el.style.visibility = "hidden"));
    });
    const bgBuf = await page.screenshot();
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10").forEach((el) => (el.style.visibility = ""));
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

    // Parágrafo está em off-white a 85% (#F5F1E8 sobre fundo escuro ~ [220,217,209])
    report.heroContrast[w] = {
      h1OffWhite: await sample(boxes.h1, [245, 241, 232]),
      h1Areia: await sample(boxes.h1, [216, 201, 174]),
      paragraphOffWhite85: await sample(boxes.p, [215, 212, 205]),
    };
  }

  const info = await page.evaluate(() => {
    const h1 = document.querySelector("#inicio h1");
    const navLink = document.querySelector("header nav a");
    const heroImg = document.querySelector("#inicio img.hero-photo-img");
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    const navStyle = navLink ? getComputedStyle(navLink) : null;
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      h1Font: h1Style?.fontFamily,
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      bodyFont: bodyStyle.fontFamily,
      navFont: navStyle?.fontFamily,
      heroSrc: heroImg ? pathFromUrl(heroImg.currentSrc) : null,
      lcpMs: Math.round(window.__LCP || 0),
      cls: Math.round((window.__CLS || 0) * 10000) / 10000,
    };
    function pathFromUrl(u) { try { return new URL(u).pathname; } catch { return u; } }
  });

  report.viewports[w] = info;
  if (info.overflowX) report.passed = false;
  await ctx.close();
}

await browser.close();
server.close();
report.consoleErrors = consoleErrors;
if (consoleErrors.length > 0) report.passed = false;

fs.writeFileSync(
  REPORT_MD,
  `# Auditoria Hero v2 (EB Garamond + Jost + FOTO-HERO-02/MOBILE) — Pousada Recanto da Aroeira\n\n- **Status:** ${report.passed ? "APROVADO" : "REPROVADO"}\n- **Fontes .woff2 self-hosted:** ${report.woff2Count} arquivos (${report.woff2TotalKB} KB total)\n- **Console errors:** ${consoleErrors.length}\n\n\`\`\`json\n${JSON.stringify(report, null, 2)}\n\`\`\`\n`,
  "utf-8"
);

console.log("AUDITORIA_V2:", JSON.stringify(report));
if (!report.passed) process.exit(1);
