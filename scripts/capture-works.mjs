// Captures demo-site screenshots used as work thumbnails, plus the OG image.
// Usage: npm run build && node scripts/serve-out.mjs & node scripts/capture-works.mjs
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:4173";
const browser = await chromium.launch();
const shots = [
  { path: "/demo/axis/", out: "public/images/works/axis.webp", w: 1440, h: 900 },
  { path: "/demo/lumina/", out: "public/images/works/lumina.webp", w: 1440, h: 900 },
  {
    path: "/demo/axis/",
    out: "public/images/works/axis-mobile.webp",
    w: 390,
    h: 780,
    mobile: true,
  },
  {
    path: "/demo/lumina/",
    out: "public/images/works/lumina-mobile.webp",
    w: 390,
    h: 780,
    mobile: true,
  },
];
for (const s of shots) {
  const page = await browser.newPage({
    viewport: { width: s.w, height: s.h },
    deviceScaleFactor: s.mobile ? 2 : 1,
    isMobile: !!s.mobile,
  });
  await page.goto(base + s.path, { waitUntil: "networkidle" });
  // Hide the sample disclosure bar in thumbnails; it is shown on the work pages instead.
  await page.addStyleTag({ content: '[role="note"]{display:none!important}' });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: "png" });
  const { default: sharp } = await import("sharp");
  await sharp(buf)
    .resize({ width: s.mobile ? 390 * 2 : 1440 })
    .webp({ quality: 78 })
    .toFile(s.out);
  console.log("captured", s.out);
  await page.close();
}
await browser.close();
await import("./resize-works.mjs");
