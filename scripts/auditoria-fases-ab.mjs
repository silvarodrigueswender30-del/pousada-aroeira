import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const OUT_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/site/out";
const QA_DIR = "C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-recanto-da-aroeira/06-qa/screenshots-fases-ab";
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

const { server, port } = await startServer();
const url = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const consoleErrors = [];
const report = {
  date: new Date().toISOString(),
  heroChecks: {},
  inventoryAfter: {},
  consoleErrors: [],
  passed: true,
};

const tests = [
  { key: "390x667", w: 390, h: 667 },
  { key: "390x740", w: 390, h: 740 },
  { key: "390x844", w: 390, h: 844 },
  { key: "768x1024", w: 768, h: 1024 },
  { key: "1280x800", w: 1280, h: 800 },
  { key: "1440x900", w: 1440, h: 900 },
  { key: "1920x1080", w: 1920, h: 1080 },
];

for (const t of tests) {
  const ctx = await browser.newContext({ viewport: { width: t.w, height: t.h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[${t.key}] ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`[${t.key}] ${e.message}`));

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

  const shotPath = path.join(QA_DIR, `hero-${t.key}.png`);
  await page.screenshot({ path: shotPath });
  if (t.key === "1440x900") fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-final-1440.png"));
  if (t.key === "390x844") fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-final-390.png"));
  if (t.key === "390x667") fs.copyFileSync(shotPath, path.join(ART_DIR, "aroeira-final-390x667.png"));

  const heroCheck = await page.evaluate(() => {
    const logo = document.querySelector('#inicio img[alt="Recanto da Aroeira"]')?.getBoundingClientRect();
    const h1 = document.querySelector("#inicio h1")?.getBoundingClientRect();
    const heroBox = document.querySelector("#inicio > div")?.getBoundingClientRect();
    const btnP = document.querySelector('#inicio a[data-btn-hierarchy="primary"]')?.getBoundingClientRect();
    const btnT = document.querySelector("#inicio a.btn-tertiary-dark")?.getBoundingClientRect();
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      cls: Math.round((window.__CLS || 0) * 10000) / 10000,
      logoH: logo ? Math.round(logo.height) : null,
      gapLogoToH1: logo && h1 ? Math.round(h1.top - logo.bottom) : null,
      fitsViewport: heroBox ? Math.round(heroBox.height) <= window.innerHeight + 2 : false,
      heroH: heroBox ? Math.round(heroBox.height) : null,
      primaryBtnH: btnP ? Math.round(btnP.height) : null,
      tertiaryBtnH: btnT ? Math.round(btnT.height) : null,
    };
  });
  report.heroChecks[t.key] = heroCheck;
  if (heroCheck.overflowX) report.passed = false;

  // Inventário completo DEPOIS em 390x844 e 1440x900
  if (t.key === "390x844" || t.key === "1440x900") {
    const inv = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll("a, button, input, select"));
      const list = els.map((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const visible = r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden" && cs.opacity !== "0";
        if (!visible) return null;
        return {
          tag: el.tagName.toLowerCase(),
          text: (el.innerText || el.getAttribute("aria-label") || el.id || "").trim().replace(/\s+/g, " ").slice(0, 32),
          w: Math.round(r.width),
          h: Math.round(r.height),
          fs: Math.round(parseFloat(cs.fontSize) * 100) / 100,
          isBtn: el.classList.contains("btn") || el.tagName === "BUTTON",
        };
      }).filter(Boolean);
      return {
        totalVisible: list.length,
        smallTargetsUnder44: list.filter((i) => i.h < 44 || i.w < 44),
        smallBtnFontUnder14: list.filter((i) => i.isBtn && i.fs < 14),
      };
    });
    report.inventoryAfter[t.key] = {
      totalVisible: inv.totalVisible,
      smallTargetsCount: inv.smallTargetsUnder44.length,
      smallTargets: inv.smallTargetsUnder44,
      smallBtnFontCount: inv.smallBtnFontUnder14.length,
      smallBtnFontSample: inv.smallBtnFontUnder14.slice(0, 5),
    };

    if (t.key === "390x844") {
      // Capturar seção de acomodações no mobile para provar os novos botões padronizados
      await page.locator("#acomodacoes").scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      const bShot = path.join(QA_DIR, "bento-mobile-390.png");
      await page.screenshot({ path: bShot });
      fs.copyFileSync(bShot, path.join(ART_DIR, "aroeira-final-bento-390.png"));
    }
  }

  await ctx.close();
}

await browser.close();
server.close();
report.consoleErrors = consoleErrors;
if (consoleErrors.length > 0) report.passed = false;

fs.writeFileSync(
  REPORT_MD,
  `# Auditoria Fases A e B (Hierarquia da Hero + Sistema Único de Botões) — Pousada Recanto da Aroeira\n\n- **Status:** ${report.passed ? "APROVADO" : "REPROVADO"}\n- **Console errors:** ${consoleErrors.length}\n\n\`\`\`json\n${JSON.stringify(report, null, 2)}\n\`\`\`\n`,
  "utf-8"
);

console.log("AUDITORIA_AB:", JSON.stringify(report));
if (!report.passed) process.exit(1);
