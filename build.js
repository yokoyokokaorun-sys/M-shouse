// 言語ごとの静的ページを dist/ に書き出すスクリプト
// 使い方: node build.js   （Playwright の Chromium を使います）
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const BASE = "https://ms-house-sakae.netlify.app"; // 独自ドメインを取ったらここを変える
const AIRBNB = "https://www.airbnb.com/rooms/1772325567415739030";
const BOOK_URL = "https://www.airbnb.com/rooms/1772325567415739030?pp=4k9ua6dz&dlid=1lArd5gNiqrhMpUTltunatBZiUw96pjzZECSdAoVRXM";
// Google Search Console の確認コード（meta タグの content の値）。もらったらここに入れて再ビルド
const GSC_TOKEN = "";
const LIVE = require("./live.js");
const SRC = __dirname;
const OUT = path.join(SRC, "dist");

const LANGS = {
  ja: {
    dir: "", hreflang: "ja", ogLocale: "ja_JP",
    title: "M's House Sakae 6C｜名古屋・伏見の和モダン2DK貸切 最大7名",
    desc: "名古屋・伏見駅徒歩8分、畳の和室と洋室がある和モダンな2DK（40㎡）を一室まるごと貸切。最大7名・ベッド5台、キッチン・洗濯機付き。名古屋駅へ地下鉄1駅、大須・科学館・バンテリンドームへのお出かけにも便利です。",
    street: "栄1丁目24番38号 エムズハウス栄 6C", locality: "名古屋市中区", region: "愛知県"
  },
  en: {
    dir: "en", hreflang: "en", ogLocale: "en_US",
    title: "M's House Sakae 6C | Japanese-modern 2-bedroom apartment for up to 7 in Nagoya",
    desc: "Entire Japanese-modern 2-bedroom apartment (40 m²) with a tatami room, 8 min walk from Fushimi Station, Nagoya. Up to 7 guests, 5 beds, kitchen and washer. One subway stop to Nagoya Station; walk to Osu and the Science Museum.",
    street: "1-24-38 Sakae, M's House Sakae 6C", locality: "Naka-ku, Nagoya", region: "Aichi"
  },
  "zh-Hans": {
    dir: "zh-hans", hreflang: "zh-Hans", ogLocale: "zh_CN",
    title: "M's House 荣 6C｜名古屋伏见 和风两居室整套出租 最多7人",
    desc: "名古屋伏见站步行8分钟，带榻榻米和室的和风现代两居室（40㎡）整套独享。最多7人、5张床，配厨房和洗衣机。地铁一站到名古屋站，步行可到大须和名古屋市科学馆。",
    street: "荣1丁目24-38 M's House 荣 6C", locality: "名古屋市中区", region: "爱知县"
  },
  "zh-Hant": {
    dir: "zh-hant", hreflang: "zh-Hant", ogLocale: "zh_TW",
    title: "M's House 榮 6C｜名古屋伏見 和風兩房整間出租 最多7人",
    desc: "名古屋伏見站步行8分鐘，附榻榻米和室的和風現代兩房（40㎡）整間獨享。最多7人、5張床，附廚房與洗衣機。地鐵一站到名古屋站，步行可到大須與名古屋市科學館。",
    street: "榮1丁目24-38 M's House 榮 6C", locality: "名古屋市中區", region: "愛知縣"
  },
  ko: {
    dir: "ko", hreflang: "ko", ogLocale: "ko_KR",
    title: "M's House 사카에 6C | 나고야 후시미 화모던 투룸 전체 대여 최대 7명",
    desc: "나고야 후시미역 도보 8분, 다다미방이 있는 화모던 투룸(40㎡)을 통째로 이용하세요. 최대 7명·침대 5개, 주방과 세탁기 완비. 나고야역까지 지하철 한 정거장, 오스와 과학관까지 도보로 이동할 수 있어요.",
    street: "1-24-38 Sakae, M's House Sakae 6C", locality: "나고야시 나카구", region: "아이치현"
  }
};
const url = l => `${BASE}/${LANGS[l].dir ? LANGS[l].dir + "/" : ""}`;
const rel = l => `/${LANGS[l].dir ? LANGS[l].dir + "/" : ""}`;

function jsonLd(l) {
  const L = LANGS[l];
  const imgs = ["hero", "washitsu", "yoshitsu", "dining", "living-night", "floorplan"].map(n => `${BASE}/images/${n}.jpg`);
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "M's House Sakae 6C",
    alternateName: "エムズハウス栄 6C",
    description: L.desc,
    url: url(l),
    image: imgs,
    address: { "@type": "PostalAddress", streetAddress: L.street, addressLocality: L.locality, addressRegion: L.region, postalCode: "460-0008", addressCountry: "JP" },
    checkinTime: "16:00",
    checkoutTime: "10:00",
    petsAllowed: false,
    numberOfRooms: 2,
    amenityFeature: ["Wi-Fi", "Kitchen", "Washing machine", "Air conditioning", "Bathtub", "Elevator", "Self check-in"].map(n => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
    sameAs: [AIRBNB]
  };
}

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LANG_NAMES = { ja: "日本語", en: "EN", "zh-Hans": "简体", "zh-Hant": "繁體", ko: "한국어" };

function liveHtml(l) {
  const C = LIVE[l], u = url(l) + "live/";
  const alts = Object.keys(LANGS).map(k => `<link rel="alternate" hreflang="${LANGS[k].hreflang}" href="${url(k)}live/">`).join("\n");
  const langs = Object.keys(LANGS).map(k => `<a href="${rel(k)}live/" hreflang="${LANGS[k].hreflang}"${k === l ? ' class="on" aria-current="page"' : ""}>${LANG_NAMES[k]}</a>`).join("");
  const ld = { "@context": "https://schema.org", "@type": "WebPage", name: C.title, description: C.desc, url: u, inLanguage: LANGS[l].hreflang,
    about: { "@type": "LodgingBusiness", name: "M's House Sakae 6C", url: url(l) },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "M's House Sakae 6C", item: url(l) },
      { "@type": "ListItem", position: 2, name: C.navLabel, item: u }] } };
  return `<!DOCTYPE html>
<html lang="${LANGS[l].hreflang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(C.title)}</title>
<meta name="description" content="${esc(C.desc)}">
<link rel="canonical" href="${u}">
${alts}
<link rel="alternate" hreflang="x-default" href="${url("ja")}live/">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(C.title)}">
<meta property="og:description" content="${esc(C.desc)}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${BASE}/images/living-night.jpg">
<meta property="og:locale" content="${LANGS[l].ogLocale}">
<meta name="twitter:card" content="summary_large_image">
${GSC_TOKEN ? `<meta name="google-site-verification" content="${GSC_TOKEN}">\n` : ""}<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<header class="top">
  <a class="brand" href="${rel(l)}">M's House <span>Sakae 6C</span></a>
  <nav class="langs" aria-label="Language">${langs}</nav>
</header>
<section class="hero live-hero" style="background-image:url(/images/living-night.jpg)">
  <div class="hero-shade"></div>
  <div class="hero-inner">
    <p class="eyebrow">${esc(C.eyebrow)}</p>
    <h1>${esc(C.h1)}</h1>
    <p class="lead">${esc(C.lead)}</p>
    <a class="btn primary book" href="${BOOK_URL}" target="_blank" rel="noopener">${esc(C.cta)}</a>
  </div>
</section>
<main>
  <section class="wrap">
    <h2>${esc(C.venuesH)}</h2>
    <dl class="faq venues">${C.venues.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>
    <p class="rev-note">${esc(C.note)}</p>
  </section>
  <section class="wrap">
    <h2>${esc(C.whyH)}</h2>
    <ul>${C.why.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
    <h3>${esc(C.rulesH)}</h3>
    <p>${esc(C.rules)}</p>
    <p><a class="btn" href="${rel(l)}">${esc(C.back)}</a></p>
  </section>
  <section class="cta-end">
    <h2>${esc(C.h1)}</h2>
    <a class="btn primary book" href="${BOOK_URL}" target="_blank" rel="noopener">${esc(C.cta)}</a>
  </section>
</main>
<footer><p>© M's House Sakae 6C · Nagoya, Japan</p></footer>
</body>
</html>
`;
}

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const l of Object.keys(LANGS)) {
    await page.goto(`file://${SRC}/index.html?lang=${l}`);
    await page.waitForTimeout(200);
    const html = await page.evaluate(({ l, L, all, base, ld, gsc }) => {
      const head = document.head;
      document.title = L.title;
      head.querySelectorAll('link[rel="alternate"], link[rel="canonical"], meta[property^="og:"], meta[name="description"], meta[name^="twitter:"]').forEach(e => e.remove());
      const add = (tag, attrs) => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); head.appendChild(e); return e; };
      add("meta", { name: "description", content: L.desc });
      add("link", { rel: "canonical", href: all[l].url });
      Object.entries(all).forEach(([k, v]) => add("link", { rel: "alternate", hreflang: v.hreflang, href: v.url }));
      add("link", { rel: "alternate", hreflang: "x-default", href: all.ja.url });
      add("meta", { property: "og:type", content: "website" });
      add("meta", { property: "og:title", content: L.title });
      add("meta", { property: "og:description", content: L.desc });
      add("meta", { property: "og:url", content: all[l].url });
      add("meta", { property: "og:image", content: base + "/images/hero.jpg" });
      add("meta", { property: "og:locale", content: L.ogLocale });
      add("meta", { name: "twitter:card", content: "summary_large_image" });
      if (gsc) add("meta", { name: "google-site-verification", content: gsc });
      const ll = document.querySelector(".live-link"); if (ll) ll.href = all[l].rel + "live/";
      const s = add("script", { type: "application/ld+json" }); s.textContent = JSON.stringify(ld);
      // 言語切り替えをリンクに
      document.querySelectorAll(".langs [data-lang]").forEach(b => {
        const a = document.createElement("a");
        a.href = all[b.dataset.lang].rel; a.textContent = b.textContent; a.hreflang = all[b.dataset.lang].hreflang;
        if (b.dataset.lang === l) { a.className = "on"; a.setAttribute("aria-current", "page"); }
        b.replaceWith(a);
      });
      document.querySelector(".brand").href = all[l].rel;
      // 画像とCSSを絶対パスに
      document.querySelectorAll("img[src^='images/']").forEach(i => i.setAttribute("src", "/" + i.getAttribute("src")));
      const hero = document.querySelector(".hero"); hero.style.backgroundImage = "url(/images/hero.jpg)";
      document.querySelector('link[rel="stylesheet"]').setAttribute("href", "/style.css");
      // 翻訳用の目印と script を外し、拡大表示だけの script に差し替え
      document.querySelectorAll("script:not([type])").forEach(e => e.remove());
      document.querySelectorAll("[data-i18n],[data-i18n-list],[data-i18n-faq],[data-i18n-groups],[data-cap]").forEach(e => {
        ["data-i18n", "data-i18n-list", "data-i18n-faq", "data-i18n-groups", "data-cap"].forEach(a => e.removeAttribute(a));
      });
      const m = document.createElement("script"); m.src = "/main.js"; document.body.appendChild(m);
      return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
    }, {
      l, L: LANGS[l], base: BASE, ld: jsonLd(l), gsc: GSC_TOKEN,
      all: Object.fromEntries(Object.keys(LANGS).map(k => [k, { url: url(k), rel: rel(k), hreflang: LANGS[k].hreflang }]))
    });
    const dir = path.join(OUT, LANGS[l].dir);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
  await browser.close();

  fs.copyFileSync(path.join(SRC, "style.css"), path.join(OUT, "style.css"));
  // Google Search Console の所有権確認ファイル（消さないこと）
  fs.readdirSync(SRC).filter(f => /^google[0-9a-f]+\.html$/.test(f)).forEach(f => fs.copyFileSync(path.join(SRC, f), path.join(OUT, f)));
  fs.cpSync(path.join(SRC, "images"), path.join(OUT, "images"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "main.js"), `// 写真をタップで拡大
const lb = document.querySelector(".lightbox");
document.querySelectorAll("main img, .access-photos img").forEach(img => img.addEventListener("click", () => {
  lb.querySelector("img").src = img.src; lb.querySelector("p").textContent = img.alt; lb.hidden = false;
}));
lb.addEventListener("click", e => { if (e.target !== lb.querySelector("img")) lb.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });
`);
  for (const l of Object.keys(LANGS)) {
    const dir = path.join(OUT, LANGS[l].dir, "live");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), liveHtml(l));
  }
  const today = new Date().toISOString().slice(0, 10);
  const alts = Object.keys(LANGS).map(k => `    <xhtml:link rel="alternate" hreflang="${LANGS[k].hreflang}" href="${url(k)}"/>`).join("\n");
  const liveAlts = Object.keys(LANGS).map(k => `    <xhtml:link rel="alternate" hreflang="${LANGS[k].hreflang}" href="${url(k)}live/"/>`).join("\n");
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(LANGS).map(l => `  <url>\n    <loc>${url(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`).join("\n")}
${Object.keys(LANGS).map(l => `  <url>\n    <loc>${url(l)}live/</loc>\n    <lastmod>${today}</lastmod>\n${liveAlts}\n  </url>`).join("\n")}
</urlset>
`);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);
  console.log("built", fs.readdirSync(OUT));
})();
