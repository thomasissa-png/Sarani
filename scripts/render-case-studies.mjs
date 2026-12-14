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

  // Alignment check: lists every gap > 1 CSS px between elements that must line up.
  const align = await shot.evaluate(() => {
    const TOL = 1;
    const mm = 793.7 / 210;
    const issues = [];
    const R = (el) => el.getBoundingClientRect();
    const pages = [...document.querySelectorAll(".page")];
    const ref = {};
    const pitches = [];
    const cmp = (page, what, a, b) => {
      const d = +(a - b).toFixed(2);
      if (Math.abs(d) > TOL) issues.push(`${page}: ${what} off by ${d}px`);
    };
    for (const p of pages) {
      const id = p.id;
      const P = R(p);
      const L = P.left + 14 * mm, Rt = P.right - 14 * mm;
      const q = (sel) => p.querySelector(sel);
      const hero = q(".hero, .showcase");
      const logo = q(".logo-sarani");
      const client = q(".cs-header .right img");
      const label = q(".cs-label");
      const rule = q(".v-rule");
      // header optical centre: x-height middle of the "sarani" wordmark (rows 118-240 of 240 in the PNG)
      const lr = R(logo);
      const C = lr.top + lr.height * (179 / 240);
      let mark = label.querySelector(".bl");
      if (!mark) { mark = document.createElement("span"); mark.className = "bl"; mark.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline"; label.appendChild(mark); }
      const baseline = R(mark).bottom;
      const cs = getComputedStyle(label);
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const capAsc = ctx.measureText("H").actualBoundingBoxAscent;
      cmp(id, "label cap-height centre vs sarani x-height centre", baseline - capAsc / 2, C);
      cmp(id, "divider centre vs sarani x-height centre", R(rule).top + R(rule).height / 2, C);
      cmp(id, "client logo centre vs sarani x-height centre", R(client).top + R(client).height / 2, C);
      // left edges
      const lefts = { header: logo, eyebrow: q(".eyebrow"), title: q("h1"), opening: q(".subtitle"), hero, caption: q(".captions > :first-child"), stats: q(".stats"), "black box": q(".relevance"), footer: q(".cs-footer") };
      for (const [k, el] of Object.entries(lefts)) cmp(id, `left edge of ${k}`, R(el).left, L);
      // right edges
      const rights = { "client logo": client, hero: hero, "right block": q(".bottom .panel"), footer: q(".cs-footer") };
      for (const [k, el] of Object.entries(rights)) cmp(id, `right edge of ${k}`, R(el).right, Rt);
      // black box and right block share top and bottom
      const rb = R(q(".relevance")), pb = R(q(".bottom .panel"));
      cmp(id, "black box top vs right block top", rb.top, pb.top);
      cmp(id, "black box bottom vs right block bottom", rb.bottom, pb.bottom);
      // captions sit on the edge of their visual
      for (const c of p.querySelectorAll("[data-align-to]")) {
        const t = q(c.dataset.alignTo);
        cmp(id, `caption "${c.textContent.trim().slice(0, 24)}" left vs its visual`, R(c).left, R(t).left);
      }
      // thumbnail column: last visual ends on the hero bottom, last caption on the hero caption line, even spacing
      const thumbs = [...p.querySelectorAll(".thumb")];
      if (thumbs.length) {
        const textBottom = (el) => { const r = document.createRange(); r.selectNodeContents(el); const rs = [...r.getClientRects()]; return rs[rs.length - 1].bottom; };
        const imgs = thumbs.map((t) => R(t.querySelector(".img")));
        cmp(id, "last thumbnail bottom vs hero visual bottom", imgs[imgs.length - 1].bottom, R(q(".hero > .stage")).bottom);
        cmp(id, "last thumbnail caption baseline vs hero caption baseline", textBottom(thumbs[thumbs.length - 1].querySelector(".cap")), textBottom(q(".captions > span")));
        for (let i = 2; i < imgs.length; i++) cmp(id, `thumbnail spacing ${i}`, imgs[i].top - imgs[i - 1].bottom, imgs[1].top - imgs[0].bottom);
      }
      // black box row pitch (reported, compared to page 1 with a looser tolerance)
      const ks = [...p.querySelectorAll(".map .k:not(.head)")].map(R);
      const pitch = (ks[ks.length - 1].bottom - ks[0].top) / ks.length;
      pitches.push(`${id}: ${(pitch / mm).toFixed(2)}mm`);
      if (!("pitch" in ref)) ref.pitch = pitch; else if (Math.abs(pitch - ref.pitch) > 2 * mm) issues.push(`${id}: black box row pitch ${(pitch / mm).toFixed(2)}mm vs page 1 ${(ref.pitch / mm).toFixed(2)}mm (> 2mm apart)`);
      // positions shared by every page (relative to the page)
      const shared = {
        "header centre": C - P.top,
        "stat column 1": R(p.querySelectorAll(".stat")[0]).left - P.left,
        "stat column 2": R(p.querySelectorAll(".stat")[1]).left - P.left,
        "stat column 3": R(p.querySelectorAll(".stat")[2]).left - P.left,
        "right block width": pb.width,
        "gap header > eyebrow": R(q(".eyebrow")).top - R(q(".cs-header")).bottom,
        "gap opening block > hero": R(hero).top - R(q(".cs-title")).bottom,
        "gap hero > caption": R(q(".captions")).top - R(hero).bottom,
        "gap caption > stats": R(q(".stats")).top - R(q(".captions")).bottom,
        "gap stats > bottom blocks": R(q(".bottom")).top - R(q(".stats")).bottom,
        "gap bottom blocks > footer": R(q(".cs-footer")).top - R(q(".bottom")).bottom,
      };
      for (const [k, v] of Object.entries(shared)) {
        if (!(k in ref)) ref[k] = v; else cmp(id, `${k} vs page 1`, v, ref[k]);
      }
    }
    return { issues, pitches };
  });
  console.log(`ROW PITCH: ${align.pitches.join(" | ")}`);
  console.log(`ALIGNMENT: ${align.issues.length} gap(s) > 1px`);
  for (const i of align.issues) console.log("  - " + i);
  const pages = await shot.$$(".page");
  for (let i = 0; i < pages.length; i++) {
    const out = path.join(dir, `preview-page${i + 1}.png`);
    await pages[i].screenshot({ path: out });
    console.log("PNG  ->", out);
  }
} finally {
  await browser.close();
}
