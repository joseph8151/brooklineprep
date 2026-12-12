// public/og.png (1200×630) 생성 스크립트 — 실행: npm run og
// Playwright + Chromium이 필요합니다 (npx playwright install chromium).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const font = (p) => readFileSync(path.join(root, "node_modules", p)).toString("base64");
const cormorant = font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2");
const cormorantItalic = font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2");

const html = `<!doctype html><html><head><style>
@font-face{font-family:C;src:url(data:font/woff2;base64,${cormorant}) format('woff2');font-weight:600}
@font-face{font-family:C;src:url(data:font/woff2;base64,${cormorantItalic}) format('woff2');font-style:italic;font-weight:500}
*{margin:0;box-sizing:border-box}
body{font-variant-numeric:lining-nums;width:1200px;height:630px;overflow:hidden;font-family:C,Georgia,serif;
 background:radial-gradient(120% 120% at 85% 0%,#142A52 0%,#0B1A33 60%);color:#fff;position:relative}
.b1{position:absolute;inset:22px;border:1.5px solid rgba(197,163,90,.55)}
.b2{position:absolute;inset:30px;border:1px solid rgba(197,163,90,.3)}
.wm{position:absolute;right:-20px;bottom:-190px;font-size:720px;font-weight:600;color:#C5A35A;opacity:.07;line-height:1}
.wrap{position:absolute;inset:0;display:flex;align-items:center;gap:64px;padding:0 110px}
.word{font-size:64px;font-weight:600;letter-spacing:.16em}
.rule{width:72px;height:3px;background:#C5A35A;margin:26px 0}
.slogan{font-size:52px;font-style:italic;font-weight:500;color:#ECD290}
.sub{margin-top:18px;font-size:24px;letter-spacing:.22em;color:rgba(255,255,255,.75)}
</style></head><body>
<div class="b1"></div><div class="b2"></div><div class="wm">B</div>
<div class="wrap">
<svg width="230" height="230" viewBox="0 0 64 64">
 <circle cx="32" cy="32" r="30" fill="none" stroke="#C5A35A" stroke-width="1.2"/>
 <circle cx="32" cy="32" r="26.5" fill="none" stroke="#C5A35A" stroke-width=".5"/>
 <text x="32" y="36" text-anchor="middle" font-family="C" font-weight="600" font-size="22" fill="#FFFDF8">BP</text>
 <line x1="22" y1="41" x2="42" y2="41" stroke="#C5A35A" stroke-width=".5"/>
 <text x="32" y="48.5" text-anchor="middle" font-family="C" font-weight="600" font-size="5.4" letter-spacing="1.2" fill="#C5A35A">EST. 2026</text>
</svg>
<div><div class="word">BROOKLINE PREP</div><div class="rule"></div>
<div class="slogan">From Grade 1 to AP.</div>
<div class="sub">PREMIUM 1:1 TUTORING · SEOUL</div></div>
</div></body></html>`;

// require는 NODE_PATH(전역 설치)도 찾습니다
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public", "og.png") });
await browser.close();
console.log("public/og.png 생성 완료");
