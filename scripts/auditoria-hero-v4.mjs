import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/out";
const QA_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/screenshots-hero-v4";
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

const viewports = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
  [768, 1024],
  [390, 844],
];

const consoleErrors = [];
const report = {
  date: new Date().toISOString(),
  viewports: {},
  heroContrast: {},
  keyboardMenuTest: null,
  consoleErrors: [],
  passed: true,
};

for (const [w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[${w}] ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`[${w}] ${e.message}`));

  await page.addInitScript(() => {
    window.__CLS = 0;
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__CLS += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  // Estado 1: HERO
  const heroShot = path.join(QA_DIR, `hero-v4-${w}.png`);
  await page.screenshot({ path: heroShot });
  fs.copyFileSync(heroShot, path.join(ART_DIR, `aroeira-hero-v4-${w}.png`));

  const heroNavState = await page.evaluate(() => document.querySelector("header")?.getAttribute("data-nav"));

  // Medição de contraste por pixel em 1440 e 390
  if (w === 1440 || w === 390) {
    const boxes = await page.evaluate(() => {
      const h1 = document.querySelector("#inicio h1")?.getBoundingClientRect();
      const info = document.querySelector("#inicio .hero-stagger-3")?.getBoundingClientRect();
      return { h1, info };
    });
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10, #inicio .relative.z-20").forEach((el) => (el.style.visibility = "hidden"));
    });
    const bgBuf = await page.screenshot();
    await page.evaluate(() => {
      document.querySelectorAll("#inicio .relative.z-10, #inicio .relative.z-20").forEach((el) => (el.style.visibility = ""));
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

    report.heroContrast[w] = {
      h1OffWhite: await sample(boxes.h1, [245, 241, 232]),
      h1Areia: await sample(boxes.h1, [216, 201, 174]),
      infoBase75: await sample(boxes.info, [195, 192, 185]),
    };
  }

  // Teste interativo do Menu Fullscreen + teclado (em 1440px)
  if (w === 1440) {
    const btn = page.locator('button[aria-controls="menu-tela-cheia"]');
    await btn.click();
    await page.waitForTimeout(350);
    const menuShot = path.join(QA_DIR, "menu-fullscreen-1440.png");
    await page.screenshot({ path: menuShot });
    fs.copyFileSync(menuShot, path.join(ART_DIR, "aroeira-menu-fullscreen-1440.png"));

    const bodyLocked = await page.evaluate(() => document.body.style.overflow === "hidden");
    const dialogVisible = await page.locator("#menu-tela-cheia").isVisible();
    // Testar Tab dentro do focus trap
    await page.keyboard.press("Tab");
    const focusedInside = await page.evaluate(() => {
      const dlg = document.getElementById("menu-tela-cheia");
      return Boolean(dlg && dlg.contains(document.activeElement));
    });
    // Testar ESC fecha e devolve foco ao botão
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    const closedAfterEsc = !(await page.locator("#menu-tela-cheia").isVisible());
    const focusReturned = await page.evaluate(() =>
      document.activeElement?.getAttribute("aria-controls") === "menu-tela-cheia"
    );
    report.keyboardMenuTest = { bodyLocked, dialogVisible, focusedInside, closedAfterEsc, focusReturned };
    if (!bodyLocked || !dialogVisible || !focusedInside || !closedAfterEsc || !focusReturned) {
      report.passed = false;
    }
  }

  // Estado 2: APÓS ROLAR PARA FORA DA HERO (nav em pill aparece)
  await page.evaluate(() => window.scrollTo(0, window.innerHeight + 180));
  await page.waitForTimeout(400);
  const scrolledNavState = await page.evaluate(() => document.querySelector("header")?.getAttribute("data-nav"));
  if (w === 1440 || w === 390) {
    const scShot = path.join(QA_DIR, `nav-apos-rolar-${w}.png`);
    await page.screenshot({ path: scShot });
    fs.copyFileSync(scShot, path.join(ART_DIR, `aroeira-nav-apos-rolar-${w}.png`));
  }

  const info = await page.evaluate(() => {
    const h1 = document.querySelector("#inicio h1");
    const h1Lines = h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)) : 0;
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      cls: Math.round((window.__CLS || 0) * 10000) / 10000,
      h1Lines,
    };
  });

  report.viewports[w] = { ...info, heroNavState, scrolledNavState };
  if (info.overflowX || heroNavState !== "hero" || scrolledNavState !== "default") report.passed = false;
  await ctx.close();
}

await browser.close();
server.close();
report.consoleErrors = consoleErrors;
if (consoleErrors.length > 0) report.passed = false;

fs.writeFileSync(
  REPORT_MD,
  `# Auditoria Hero v4 (The Real Hotels — Nav 2 Estados + Menu Fullscreen) — Pousada Recanto da Aroeira\n\n- **Status:** ${report.passed ? "APROVADO" : "REPROVADO"}\n- **Console errors:** ${consoleErrors.length}\n\n\`\`\`json\n${JSON.stringify(report, null, 2)}\n\`\`\`\n`,
  "utf-8"
);

console.log("AUDITORIA_V4:", JSON.stringify(report));
if (!report.passed) process.exit(1);
