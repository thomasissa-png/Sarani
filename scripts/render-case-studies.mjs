// Renders docs/pm/tiktok-case-studies/case-studies.html to PDF + PNG previews.
// Usage: node scripts/render-case-studies.mjs
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "docs/pm/tiktok-case-studies");
const htmlUrl = pathToFileURL(path.join(dir, "case-studies.html")).href;
const pdfPath = path.join(dir, "Sarani_Case-Studies_TikTok.pdf");

const browser = await chromium.launch();
try {
  // PDF
  const page = await browser.newPage();
  await page.goto(htmlUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: pdfPath, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log("PDF  ->", pdfPath);

  // PNG previews, one per page, plus a layout sanity check
  const shot = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await shot.goto(htmlUrl, { waitUntil: "networkidle" });
  await shot.evaluate(() => document.fonts.ready);
  await shot.emulateMedia({ media: "print" });
  const report = await shot.evaluate(() =>
    [...document.querySelectorAll(".page")].map((p) => {
      const footer = p.querySelector(".cs-footer");
      const pr = p.getBoundingClientRect();
      const fr = footer.getBoundingClientRect();
      const kids = [...p.children].filter((c) => c !== footer);
      const lastBottom = Math.max(...kids.map((c) => c.getBoundingClientRect().bottom));
      const overflowing = [...p.querySelectorAll("*")].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > pr.right + 0.5 || r.bottom > pr.bottom + 0.5);
      }).map((el) => el.className || el.tagName);
      const clipped = [...p.querySelectorAll("p, li, h1, h3, blockquote, .k, .v, .lbl, .cap")]
        .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
        .map((el) => el.textContent.slice(0, 40));
      const pxPerMm = pr.width / 210;
      return { id: p.id, slackMm: +((pr.bottom - fr.bottom) / pxPerMm).toFixed(1), gapAboveFooterMm: +((fr.top - lastBottom) / pxPerMm).toFixed(1), overflowing, clipped };
    })
  );
  console.log(JSON.stringify(report, null, 2));
  const pages = await shot.$$(".page");
  for (let i = 0; i < pages.length; i++) {
    const out = path.join(dir, `preview-page${i + 1}.png`);
    await pages[i].screenshot({ path: out });
    console.log("PNG  ->", out);
  }
} finally {
  await browser.close();
}
