/**
 * 공유 미리보기 이미지(OG, 1200×630 JPG) 생성기.
 * 실행: node scripts/make-og.mts
 * 결과: public/images/og/{page}.jpg, og/work/{slug}.jpg, og/guide/{slug}.jpg
 * 문구는 lib/content.ts의 ogText · cases와 lib/guides에서 가져온다. (카카오톡 호환을 위해 webp가 아닌 jpg)
 */
import { registerHooks } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

// lib 안의 확장자 없는 import("./types")를 .ts로 찾게 한다
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith(".") && ctx.parentURL?.endsWith(".ts")) {
      const p = fileURLToPath(new URL(spec, ctx.parentURL));
      for (const c of [p + ".ts", path.join(p, "index.ts")]) if (existsSync(c)) return next(pathToFileURL(c).href, ctx);
    }
    return next(spec, ctx);
  },
});

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { ogText, cases } = await import(pathToFileURL(path.join(root, "lib/content.ts")).href);
const { guides } = await import(pathToFileURL(path.join(root, "lib/guides/index.ts")).href);
const { chromium } = await import("playwright");

const dataUri = (p: string) => `data:image/webp;base64,${readFileSync(path.join(root, "public", p)).toString("base64")}`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const logo = dataUri("/images/logo-mark.webp");

/** 왼쪽: 브랜드 · 큰 제목 · 한 줄 설명 · 가격줄 / 오른쪽: 이미지 */
const card = (o: { kicker: string; title: string[]; sub: string; img?: string; imgFit?: "mockup" | "object" }) => `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#060e14;color:#f3f2ee;font-family:"Pretendard Variable",sans-serif;position:relative;overflow:hidden;word-break:keep-all}
.l{position:absolute;left:72px;top:64px;bottom:64px;width:${o.img ? 620 : 1056}px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:700;letter-spacing:-0.02em}
.brand img{width:40px;height:40px;border-radius:8px}
.brand span{font-weight:500;color:#8a97a3;font-size:22px}
.kicker{margin-top:auto;font-size:24px;font-weight:600;color:#6fa8d6;letter-spacing:-0.01em}
h1{margin-top:16px;font-size:${o.title.join("").length > 22 ? 58 : 68}px;line-height:1.18;font-weight:800;letter-spacing:-0.035em}
p{margin-top:22px;font-size:25px;line-height:1.45;color:rgba(243,242,238,.72);letter-spacing:-0.01em}
.price{margin-top:34px;padding-top:22px;border-top:1px solid rgba(243,242,238,.16);font-size:21px;color:rgba(243,242,238,.6)}
.r{position:absolute;right:0;top:0;bottom:0;width:520px;display:flex;align-items:center;justify-content:center}
.r img{${o.imgFit === "object" ? "width:440px;height:440px;object-fit:contain" : "width:500px;height:500px;object-fit:cover;border-radius:16px"}}
.glow{position:absolute;right:-120px;top:50%;width:640px;height:640px;transform:translateY(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(111,168,214,.18),transparent)}
</style></head><body>
${o.img ? `<div class="glow"></div><div class="r"><img src="${o.img}"></div>` : ""}
<div class="l">
<div class="brand"><img src="${logo}">${esc(ogText.brand)}<span>${esc(ogText.tagline)}</span></div>
<div class="kicker">${esc(o.kicker)}</div>
<h1>${o.title.map(esc).join("<br>")}</h1>
<p>${esc(o.sub)}</p>
<div class="price">${esc(ogText.priceLine)}</div>
</div></body></html>`;

const outDir = path.join(root, "public/images/og");
for (const d of ["", "work", "guide"]) mkdirSync(path.join(outDir, d), { recursive: true });

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const shot = async (html: string, file: string) => {
  await p.setContent(html, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(outDir, file), type: "jpeg", quality: 86 });
};

const pageImg: Record<string, string> = { home: "okhome", service: "pilatesjyoung", work: "hansarang", price: "seowol", faq: "baekkot", guide: "" };
for (const [k, v] of Object.entries(ogText.pages) as [string, { kicker: string; title: string[]; sub: string }][]) {
  const img = pageImg[k] ? dataUri(`/images/work/${pageImg[k]}.webp`) : dataUri("/images/guide-05-object.webp");
  await shot(card({ kicker: v.kicker, title: v.title, sub: v.sub, img, imgFit: pageImg[k] ? "mockup" : "object" }), `${k}.jpg`);
}
for (const c of cases) {
  await shot(
    card({ kicker: c.live ? ogText.caseLive : ogText.caseConcept, title: [c.name], sub: `${c.industry}${c.region ? ` · ${c.region}` : ""} ${ogText.caseSuffix}`, img: dataUri(c.thumb) }),
    `work/${c.slug}.jpg`,
  );
}
for (const g of guides) {
  const t: string = g.title;
  const cut = t.length > 16 ? t.lastIndexOf(" ", Math.ceil(t.length / 2) + 2) : -1;
  await shot(
    card({ kicker: ogText.guideLabel, title: cut > 0 ? [t.slice(0, cut), t.slice(cut + 1)] : [t], sub: "", img: dataUri(g.thumb.src), imgFit: "object" }),
    `guide/${g.slug}.jpg`,
  );
}
await b.close();
console.log(`OG 이미지 ${Object.keys(ogText.pages).length + cases.length + guides.length}장 생성: public/images/og/`);
