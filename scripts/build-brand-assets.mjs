// Generates /public/logos/*.svg, apple-icon.png and og.png from the wordmark geometry.
// Run once after changing the logo: node scripts/build-brand-assets.mjs
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { chromium } from "@playwright/test";

const letters = `
<path d="M90.2 23 A42 42 0 1 0 90.2 77"/><circle cx="164" cy="50" r="42"/>
<path d="M236 0 V100 M304 0 V100 M232 -6 L308 106"/><path d="M330 -8 L371 104 M412 -8 L371 104"/>
<path d="M436 0 V100 M428 8 H494 M428 50 H488 M428 92 H494"/>
<path d="M516 0 V100 M508 8 H546 A25 25 0 0 1 546 58 H508 M540 58 L578 110"/><path d="M598 8 H678 M638 0 V100"/>`;
const mark = (ink, dot, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 708 100" width="708" height="100">${
    bg ? `<rect x="8" width="708" height="100" fill="${bg}"/>` : ""
  }<defs><clipPath id="c"><rect x="0" y="0" width="716" height="100"/></clipPath></defs><g clip-path="url(#c)" fill="none" stroke="${ink}" stroke-width="16">${letters}</g><rect x="692" y="76" width="24" height="24" fill="${dot}"/></svg>\n`;

await writeFile("public/logos/convert-wordmark.svg", mark("#101722", "#2563EB"));
await writeFile("public/logos/convert-wordmark-mono.svg", mark("#101722", "#101722"));
await writeFile("public/logos/convert-wordmark-inverse.svg", mark("#FFFFFF", "#60A5FA"));
const symbol = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#101722"/><path d="M43.6 22.4A15 15 0 1 0 43.6 41.6" fill="none" stroke="#fff" stroke-width="7"/><rect x="45" y="38" width="9" height="9" fill="#60A5FA"/></svg>\n`;
await writeFile("public/logos/convert-symbol.svg", symbol);
await sharp(Buffer.from(symbol.replace('rx="12"', 'rx="0"')))
  .resize(180, 180)
  .png()
  .toFile("public/apple-icon.png");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(
  `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@700&display=block" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;background:#F8FAFC;font-family:'Zen Kaku Gothic New';color:#101722;position:relative;overflow:hidden}
.g{position:absolute;inset:0;display:grid;grid-template-columns:repeat(12,1fr);padding:0 72px;column-gap:20px}.g div{border-left:1px solid #E2E8F0}
.m{position:absolute;left:80px;top:72px;width:280px}h1{position:absolute;left:76px;bottom:120px;margin:0;font-size:84px;line-height:1.16;letter-spacing:-0.035em}
.d{display:inline-block;width:.2em;height:.2em;background:#2563EB;margin-left:.06em}p{position:absolute;left:80px;bottom:62px;margin:0;font-size:22px;color:#64748B}</style></head>
<body><div class="g">${"<div></div>".repeat(12)}</div><div class="m">${mark("#101722", "#2563EB").replace('width="708" height="100"', 'width="280"')}</div>
<h1>見られるサイトから、<br>選ばれるサイトへ<span class="d"></span></h1><p>デザインと集客導線を一体で設計するWeb制作スタジオ</p></body></html>`,
  { waitUntil: "networkidle" },
);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("brand assets written");
