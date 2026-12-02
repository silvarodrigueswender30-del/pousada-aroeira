import { spawn, execSync } from 'child_process';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from '../../../pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const OUT_DIR = path.join(SITE_DIR, 'out');
const QA_DIR = path.join(PROJ_DIR, '06-qa', 'screenshots-fase2');
const ART_DIR = 'C:\\Users\\Teste\\.gemini\\antigravity\\brain\\b8c85909-ecc1-4772-9750-fad5d8fe4793';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(QA_DIR, { recursive: true });

// 1. Build estático Next.js (pode ser pulado com --skip-build quando já executado)
if (!process.argv.includes('--skip-build')) {
  console.log('1) Executando next build...');
  execSync('npm run build', { cwd: SITE_DIR, stdio: 'inherit' });
}

// 2. Static server local para auditoria na mesma execução (Regra 8 Windows sandbox)
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(OUT_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(OUT_DIR, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const BASE_URL = `http://127.0.0.1:${port}`;
console.log(`2) Servidor local ativo em ${BASE_URL}`);

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

const report = {
  date: new Date().toISOString(),
  viewports: {},
  consoleErrors: [],
  forbiddenPublicMatches: [],
  logoLoaded: false,
  reducedMotionOk: false,
  passed: true,
};

try {
  // 3. Capturar 375, 768 e 1440 + checagens de DOM, console, overflow e termos proibidos
  for (const vp of [
    { name: '375', width: 375, height: 812 },
    { name: '768', width: 768, height: 1024 },
    { name: '1440', width: 1440, height: 900 },
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(`${vp.name}: ${m.text()}`); });
    page.on('pageerror', (e) => report.consoleErrors.push(`${vp.name}: ${e.message}`));

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1200);

    // Scroll to trigger ScrollTrigger entrances so fullPage screenshot shows final state
    const docH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= docH; y += 350) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(70);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    const check = await page.evaluate(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
      const visibleText = document.body.innerText;
      const bad = [];
      for (const re of [/\[A CONFIRMAR\]/i, /F-\d{2}/i, /Fonte:/i, /Foto não enviada/i]) {
        if (re.test(visibleText)) bad.push(re.source);
      }
      const imgs = [...document.querySelectorAll('img')];
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
      const waBtns = document.querySelectorAll('[data-wa-source]').length;
      const jsonLd = Boolean(document.querySelector('script[type="application/ld+json"]'));
      return { overflowX, bad, brokenImgs, waBtns, jsonLd, docHeight: document.body.scrollHeight };
    });

    report.viewports[vp.name] = check;
    if (check.bad.length) report.forbiddenPublicMatches.push(...check.bad);
    if (check.overflowX || check.brokenImgs.length > 0) report.passed = false;
    if (vp.name === '1440') report.logoLoaded = check.brokenImgs.length === 0;

    const fullP = path.join(QA_DIR, `full-${vp.name}.png`);
    await page.screenshot({ path: fullP, fullPage: true });
    if (vp.name === '1440' || vp.name === '375') {
      fs.copyFileSync(fullP, path.join(ART_DIR, `aroeira-site-${vp.name}.png`));
    }
    await page.close();
  }

  // 4. Checar prefers-reduced-motion
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(300);
  report.reducedMotionOk = await rmPage.evaluate(() => {
    const pre = document.querySelector('.aroeira-preloader');
    const disp = pre ? getComputedStyle(pre).display : 'none';
    return disp === 'none';
  });
  await rmCtx.close();

  // 5. Gerar vídeo de rolagem completo em 390x844 (MP4 30fps via ffmpeg pipe)
  console.log('3) Gravando vídeo de rolagem completo em 390x844...');
  const vPage = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await vPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await vPage.evaluate(() => document.fonts.ready);
  await vPage.waitForTimeout(500);
  const totalH = await vPage.evaluate(() => document.body.scrollHeight - window.innerHeight);
  const videoPath = path.join(QA_DIR, 'rolagem-mobile-390x844.mp4');
  const ff = spawn('ffmpeg', [
    '-y', '-v', 'error',
    '-f', 'image2pipe', '-vcodec', 'png', '-r', '15', '-i', 'pipe:0',
    '-vf', 'scale=390:844,format=yuv420p',
    '-c:v', 'libx264', '-crf', '22', '-preset', 'fast', '-movflags', '+faststart',
    videoPath
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
  const totalSteps = 120; // 8s @ 15fps smooth mobile scroll
  for (let s = 0; s <= totalSteps; s++) {
    const p = s / totalSteps;
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    await vPage.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * ease));
    await vPage.waitForTimeout(16);
    const buf = await vPage.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await ffDone;
  await vPage.close();
  console.log(`OK vídeo de rolagem: ${videoPath}`);

  // 6. Prova visual da logo & isologo vetorizados (lado a lado)
  const logoPage = await browser.newPage({ viewport: { width: 1200, height: 500 } });
  await logoPage.setContent(`
    <body style="margin:0;background:#F5F1E8;display:grid;grid-template-columns:1fr 1fr;height:500px;font-family:sans-serif">
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:#F5F1E8;padding:32px">
        <img src="${BASE_URL}/brand/isologo-aroeira-verde.svg" style="height:170px" />
        <img src="${BASE_URL}/brand/logo-aroeira-verde.svg" style="height:110px" />
        <div style="font-size:13px;color:#354638;font-weight:700">SVG VETORIZADO — VERDE #354638 SOBRE OFF-WHITE</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:#263329;padding:32px">
        <img src="${BASE_URL}/brand/isologo-aroeira-offwhite.svg" style="height:170px" />
        <img src="${BASE_URL}/brand/logo-aroeira-areia.svg" style="height:110px" />
        <div style="font-size:13px;color:#D8C9AE;font-weight:700">SVG VETORIZADO — OFF-WHITE & AREIA SOBRE VERDE</div>
      </div>
    </body>
  `);
  const logoProof = path.join(QA_DIR, 'prova-logo-vetorizada.png');
  await logoPage.screenshot({ path: logoProof });
  fs.copyFileSync(logoProof, path.join(ART_DIR, 'aroeira-logo-vetorizada.png'));
  await logoPage.close();

} finally {
  await browser.close();
  server.close();
}

if (report.consoleErrors.length > 0 || report.forbiddenPublicMatches.length > 0 || !report.reducedMotionOk) {
  report.passed = false;
}

const md = `# Auditoria Fase 2 — Pousada Recanto da Aroeira

- **Data:** ${report.date}
- **Status:** ${report.passed ? 'APROVADO (0 pendências críticas)' : 'REPROVADO'}
- **Console errors:** ${report.consoleErrors.length}
- **Termos proibidos visíveis no HTML público:** ${report.forbiddenPublicMatches.length}
- **Logo/Isologo SVG carregados:** ${report.logoLoaded}
- **prefers-reduced-motion:** ${report.reducedMotionOk}

\`\`\`json
${JSON.stringify(report, null, 2)}
\`\`\`
`;
fs.writeFileSync(path.join(PROJ_DIR, '06-qa', 'AUDITORIA-ULTIMA.md'), md, 'utf8');
console.log('AUDITORIA RESULTADO:', JSON.stringify(report));
if (!report.passed) process.exit(1);
