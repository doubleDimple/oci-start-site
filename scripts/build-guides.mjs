#!/usr/bin/env node
/**
 * Static SEO HTML generator for OCI-Start Field Guides.
 * Generates standalone crawlable HTML pages for both ZH (/guides/*.html)
 * and EN (/guides/en/*.html), plus /sitemap.xml and /robots.txt.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_ORIGIN = "https://oci.objboy.com";

const dataDir = path.join(ROOT, "guides");
const sandbox = {};
const parts = fs.readdirSync(dataDir)
  .filter((file) => /^guides-data-part\d+\.js$/.test(file))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
for (const file of parts) {
  new Function("window", fs.readFileSync(path.join(dataDir, file), "utf8"))(sandbox);
}
// The reading order is independent of which source file holds each guide.
const GUIDES = sandbox.OCI_GUIDES.sort((a, b) => Number(a.num) - Number(b.num));
const STAGES = [...new Set(GUIDES.map((guide) => guide.stage))];
const latestUpdate = GUIDES.map((guide) => guide.updated || guide.published).sort().at(-1);
const SHOTS = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/guide-shots.json"), "utf8"));
const API_GUIDE = "api-key-least-privilege";

// Highlight rectangles use the original image's coordinate system.
for (const [file, { width, height, highlights = [] }] of Object.entries(SHOTS)) {
  for (const rect of highlights) {
    const [x, y, w, h] = rect;
    if (rect.length !== 4 || !rect.every(Number.isInteger) || x < 0 || y < 0 ||
        w <= 0 || h <= 0 || x + w > width || y + h > height) {
      throw new Error(`Invalid highlight on ${file}: ${rect}`);
    }
  }
}

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}

// Fail before writing pages when a screenshot or its attribution is missing.
const slugs = new Set();
for (const [index, guide] of GUIDES.entries()) {
  if (!/^[a-z0-9-]+$/.test(guide.id) || slugs.has(guide.id) || guide.num !== String(index + 1).padStart(2, "0")) {
    throw new Error(`Invalid guide slug or sequence at ${guide.id}`);
  }
  slugs.add(guide.id);
  if (!validDate(guide.published) || (guide.updated !== undefined && (!validDate(guide.updated) || guide.updated < guide.published))) {
    throw new Error(`Invalid publication dates for ${guide.id}`);
  }
  for (const lang of ["zh", "en"]) {
    const { sections } = guide[lang];
    if (new Set(sections.map((s) => s.id)).size !== sections.length) {
      throw new Error(`Duplicate section ID in ${guide.id} (${lang})`);
    }
    const panel = sections.findIndex((sec) => sec.id === "oci-start");
    if (panel <= 0 || !sections.slice(0, panel).some((sec) => sec.shot)) {
      throw new Error(`${guide.id} (${lang}) needs an illustrated console walkthrough before OCI-Start`);
    }
    sections.forEach(({ shot }, i) => {
      if (!shot) return;
      const image = SHOTS[shot.file];
      if (!image?.width || !image.height || !shot.caption || (i < panel && !image.source)
          || !fs.existsSync(path.join(ROOT, "assets/guides", shot.file))) {
        throw new Error(`Check screenshot ${shot.file} for ${guide.id} (${lang})`);
      }
    });
  }
}

const UI = {
  zh: {
    htmlLang: "zh-CN",
    indexTitle: "甲骨文云控制台实战指南 | OCI-Start",
    indexDesc: "甲骨文云 OCI 控制台图文教程，介绍新账号登录、免费开机与跨区域收费、API 密钥、Linux 实例、磁盘、网络和预算预警，再用 OCI-Start 管理租户。",
    skip: "跳到主要内容",
    homeAria: "OCI-Start 首页",
    navAria: "主导航",
    drawerAria: "导航菜单",
    mobileNavAria: "移动导航",
    openMenuAria: "打开导航菜单",
    closeMenuAria: "关闭导航菜单",
    navFeatures: "功能概览",
    navShots: "使用平台",
    navStart: "快速开始",
    navAll: "功能清单",
    navGuides: "实战教程",
    navFaq: "常见问题",
    navDocs: "文档",
    docsHref: "https://github.com/doubleDimple/oci-start#readme",
    toDark: "切换到深色主题",
    toLight: "切换到浅色主题",
    switchLangLabel: "EN",
    switchLangAria: "Switch to English",
    switchLangCode: "en",
    footHome: "返回首页",
    footCopy: "基于 Apache-2.0 协议发布 · Copyright © 2024–present",
    heroEyebrow: "OCI FIELD GUIDES",
    heroTitle: "甲骨文云控制台实战指南",
    heroLead: "刚注册账号？先看[第 01 篇的免费开机与跨区费用指南](./first-day-account.html)。已有实例？按[第 02 篇获取 API 配置](./api-key-least-privilege.html)，再接入 OCI-Start。",
    updated: "更新于",
    search: "搜索教程",
    noResults: "没有找到匹配的教程。试试其他关键词或主题。",
    topics: "教程主题",
    filterLabel: "按主题筛选教程",
    filterAll: "全部篇章",
    stages: { basics: "入门基础", security: "账号安全", ops: "连接与排错", compute: "创建与扩容", storage: "存储与备份", network: "云网络", billing: "费用与预算" },
    countTpl: "共 {n} 篇教程",
    readTime: "约 {m} 分钟阅读",
    backToAll: "教程目录",
    chapters: "全部教程",
    authorNote: "开始前",
    tocTitle: "本篇目录",
    fullSize: "查看原图",
    preview: "查看大图",
    closePreview: "关闭大图",
    docs: "Oracle 官方文档",
    panel: "面板操作",
    setup: "部署 OCI-Start",
    connect: "查看如何获取 API 密钥并导入租户",
    credits: "控制台截图来源及许可",
    prevLabel: "← 上一篇",
    nextLabel: "下一篇 →",
    copyBtn: "复制",
    copyOk: "已复制",
    copyFail: "复制失败",
    crumbHome: "首页",
    crumbGuides: "实战教程",
  },
  en: {
    htmlLang: "en",
    indexTitle: "Oracle Cloud Console Field Guides | OCI-Start",
    indexDesc: "Oracle Cloud Console guides for first sign-in, Free Tier, regional costs, API keys, Linux VMs, storage, networking, spending alerts and OCI-Start.",
    skip: "Skip to main content",
    homeAria: "OCI-Start home",
    navAria: "Main",
    drawerAria: "Navigation menu",
    mobileNavAria: "Mobile navigation",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    navFeatures: "Features",
    navShots: "Platforms",
    navStart: "Get Started",
    navAll: "All Features",
    navGuides: "Guides",
    navFaq: "FAQ",
    navDocs: "Docs",
    docsHref: "https://github.com/doubleDimple/oci-start/blob/master/README.en.md",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    switchLangLabel: "中文",
    switchLangAria: "切换为中文",
    switchLangCode: "zh",
    footHome: "Home",
    footCopy: "Released under the Apache-2.0 License · Copyright © 2024–present",
    heroEyebrow: "OCI FIELD GUIDES",
    heroTitle: "Oracle Cloud Console Field Guides",
    heroLead: "New to OCI? [Plan your first VM and check regional costs in guide 01](./first-day-account.html). Already running a VM? [Get your API configuration in guide 02](./api-key-least-privilege.html) to connect OCI-Start.",
    updated: "Updated",
    search: "Search guides",
    noResults: "No guides found. Try another keyword or topic.",
    topics: "Topics",
    filterLabel: "Filter guides by topic",
    filterAll: "All guides",
    stages: { basics: "Basics", security: "Account security", ops: "Troubleshooting", compute: "Compute", storage: "Storage", network: "Networking", billing: "Costs" },
    countTpl: "Showing {n} of {total} guides",
    readTime: "{m} min read",
    backToAll: "Guide index",
    chapters: "All guides",
    authorNote: "Before you begin",
    tocTitle: "On this page",
    fullSize: "Full size",
    preview: "Enlarge screenshot",
    closePreview: "Close preview",
    docs: "Oracle documentation",
    panel: "In the panel",
    setup: "Install OCI-Start",
    connect: "Get an API key and connect a tenancy",
    credits: "Console screenshots and licenses",
    prevLabel: "← Previous",
    nextLabel: "Next →",
    copyBtn: "Copy",
    copyOk: "Copied",
    copyFail: "Failed",
    crumbHome: "Home",
    crumbGuides: "Guides",
  },
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Prefer a break between questions over one in the middle of a word.
function formatTitle(title) {
  const questions = title.split(/(?<=？)(?=.)/u);
  return questions.length === 1 ? esc(title) :
    questions.map((part) => `<span class="title-part">${esc(part)}</span>`).join("");
}

function formatInline(str) {
  let safe = esc(str);
  safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
  safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\[([^\]]+)\]\((#[a-z0-9-]+|\.\/[a-z0-9-]+\.html)\)/g, '<a href="$2">$1</a>');
  return safe.replace(/\[([^\]]+)\]\((https:\/\/(?:cloud\.oracle\.com|signup\.oraclecloud\.com|www\.oracle\.com\/corporate\/contact)\/)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function renderShell({ lang, title, description, canonicalUrl, altZhUrl, altEnUrl, ogType, ogImage, jsonLd, altSwitchHref, mainHtml }) {
  const t = UI[lang];
  const rootPrefix = lang === "en" ? "../../" : "../";
  const guidesCssHref = lang === "en" ? "../guides.css?v=10" : "./guides.css?v=10";
  const guidesJsHref = lang === "en" ? "../guides.js?v=6" : "./guides.js?v=6";
  const homeHref = rootPrefix;
  const guidesIndexHref = "./";

  return `<!DOCTYPE html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="text-scale" content="scale">
  <meta name="color-scheme" content="light dark">
  <script>
    try {
      const theme = localStorage.getItem("color-scheme");
      document.querySelector('meta[name="color-scheme"]').content = theme || "light dark";
      document.documentElement.dataset.theme = theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    } catch (_) {}
  </script>
  <meta name="theme-color" id="themeColorLight" media="(prefers-color-scheme: light)" content="#f8f8f5">
  <meta name="theme-color" id="themeColorDark" media="(prefers-color-scheme: dark)" content="#191b19">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta property="og:site_name" content="OCI-Start">
  <meta property="og:locale" content="${lang === "zh" ? "zh_CN" : "en_US"}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="zh-CN" href="${esc(altZhUrl)}">
  <link rel="alternate" hreflang="en" href="${esc(altEnUrl)}">
  <link rel="alternate" hreflang="x-default" href="${esc(altZhUrl)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <link rel="icon" type="image/svg+xml" href="${rootPrefix}favicon.svg?v=2">
  <link rel="stylesheet" href="${rootPrefix}styles.css?v=14">
  <link rel="stylesheet" href="${rootPrefix}sections.css?v=19">
  <link rel="stylesheet" href="${guidesCssHref}">
</head>
<body class="${ogType === "article" ? "reader-page" : "catalog-page"}">
  <a class="skip-link" href="#main">${esc(t.skip)}</a>
  <header class="nav" id="nav">
    <div class="container nav-inner">
      <a class="nav-logo" href="${homeHref}" aria-label="${esc(t.homeAria)}">
        <img src="${rootPrefix}assets/brand/oci-start.svg" alt="" width="34" height="34"><span>OCI-Start</span>
      </a>
      <nav class="nav-links" aria-label="${esc(t.navAria)}">
        <a href="${homeHref}#features">${esc(t.navFeatures)}</a>
        <a href="${homeHref}#screenshots">${esc(t.navShots)}</a>
        <a href="${homeHref}#quick-start">${esc(t.navStart)}</a>
        <a href="${homeHref}#all-features">${esc(t.navAll)}</a>
        <a href="${guidesIndexHref}" aria-current="page">${esc(t.navGuides)}</a>
        <a href="${homeHref}#faq">${esc(t.navFaq)}</a>
        <a href="${t.docsHref}" target="_blank" rel="noopener noreferrer"><span>${esc(t.navDocs)}</span> <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
      </nav>
      <div class="nav-tools">
        <a class="tool-btn lang-btn" id="langSwitchLink" href="${esc(altSwitchHref)}" data-target-lang="${t.switchLangCode}" lang="${t.switchLangCode === "zh" ? "zh-CN" : "en"}" aria-label="${esc(t.switchLangAria)}">${esc(t.switchLangLabel)}</a>
        <button type="button" class="tool-btn theme-btn" id="themeBtn">
          <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <span class="sr-only label-to-dark">${esc(t.toDark)}</span>
          <span class="sr-only label-to-light">${esc(t.toLight)}</span>
        </button>
        <a class="gh-btn" href="https://github.com/doubleDimple/oci-start" target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.15c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg> <span class="gh-label">GitHub</span>
        </a>
        <button type="button" class="tool-btn menu-btn" id="drawerOpenBtn" aria-label="${esc(t.openMenuAria)}" aria-expanded="false" aria-controls="navDrawer"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
      </div>
    </div>
  </header>

  <dialog class="nav-drawer" id="navDrawer" aria-label="${esc(t.drawerAria)}">
    <div class="nav-drawer-scroller">
      <nav class="nav-drawer-sheet" aria-label="${esc(t.mobileNavAria)}">
        <div class="nav-drawer-head">
          <span class="nav-logo">
            <img src="${rootPrefix}assets/brand/oci-start.svg" alt="" width="30" height="30">
            <span>OCI-Start</span>
          </span>
          <button type="button" class="tool-btn" id="drawerCloseBtn" aria-label="${esc(t.closeMenuAria)}" autofocus>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <ul class="nav-drawer-list">
          <li><a href="${homeHref}#features">${esc(t.navFeatures)}</a></li>
          <li><a href="${homeHref}#screenshots">${esc(t.navShots)}</a></li>
          <li><a href="${homeHref}#quick-start">${esc(t.navStart)}</a></li>
          <li><a href="${homeHref}#all-features">${esc(t.navAll)}</a></li>
          <li><a href="${guidesIndexHref}">${esc(t.navGuides)}</a></li>
          <li><a href="${homeHref}#faq">${esc(t.navFaq)}</a></li>
        </ul>
        <div class="nav-drawer-ext">
          <a href="${t.docsHref}" target="_blank" rel="noopener noreferrer">${esc(t.navDocs)}</a>
          <a href="https://github.com/doubleDimple/oci-start" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </nav>
    </div>
  </dialog>

  <main id="main" class="guides-shell" tabindex="-1">
    <div class="container">
      ${mainHtml}
    </div>
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-mast">
        <a class="footer-logo" href="${homeHref}" aria-label="${esc(t.homeAria)}"><img src="${rootPrefix}assets/brand/oci-start.svg" width="32" height="32" alt="">OCI-Start</a>
        <p class="footer-links">
          <a href="${homeHref}">${esc(t.footHome)}</a>
          <a href="${rootPrefix}assets/guides/NOTICE.txt">${esc(t.credits)}</a>
          <a href="${guidesIndexHref}">${esc(t.navGuides)}</a>
          <a href="https://github.com/doubleDimple/oci-start" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://github.com/doubleDimple/oci-start/issues" target="_blank" rel="noopener noreferrer">Issues</a>
        </p>
      </div>
      <p class="footer-copy"><span>${esc(t.footCopy)}</span> <a href="https://github.com/doubleDimple" target="_blank" rel="noopener noreferrer">doubleDimple</a></p>
    </div>
  </footer>

  <script src="${guidesJsHref}" defer></script>
</body>
</html>
`;
}

function coverFile(guide, lang) {
  const { sections } = guide[lang];
  const cover = sections.find((sec) => guide.cover ? sec.id === guide.cover : sec.shot);
  if (!cover?.shot) throw new Error(`Missing cover for ${guide.id} (${lang})`);
  return cover.shot.file;
}

function renderScreenshot({ file, caption }, lang) {
  const t = UI[lang];
  const { width, height, source, highlights = [] } = SHOTS[file];
  const marks = highlights.map(([x, y, w, h]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`).join("");
  const overlay = marks
    ? `<svg class="guide-shot-marks" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">${marks}</svg>`
    : "";
  const href = (lang === "en" ? "../../" : "../") + "assets/guides/" + file;
  const credit = source
    ? (source.includes("oracle-livelabs") ? "Oracle LiveLabs" : "Oracle")
    : (lang === "en" ? "OCI-Start · Demo data" : "OCI-Start · 演示数据");
  return `<figure class="guide-shot">
            <a href="${esc(href)}" target="_blank" rel="noopener" title="${esc(t.preview)}">
              <img src="${esc(href)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(caption)}">${overlay}
            </a>
            <figcaption><span>${formatInline(caption)} <span class="guide-credit">${source ? `<a href="${esc(source)}" target="_blank" rel="noopener noreferrer">${credit}</a>` : credit}</span></span>
              <a class="guide-shot-link" href="${esc(href)}" target="_blank" rel="noopener">${t.fullSize} ↗</a>
            </figcaption>
          </figure>`;
}

function articleImages(guide, lang) {
  const files = new Set([coverFile(guide, lang)]);
  for (const { shot } of guide[lang].sections) {
    if (shot) files.add(shot.file);
  }
  return Array.from(files, (file) => `${SITE_ORIGIN}/assets/guides/${file}`);
}

function ogShotUrl(guide, lang) {
  return `${SITE_ORIGIN}/assets/guides/${coverFile(guide, lang)}`;
}

const icons = {
  back: "M20 12H4m7-7-7 7 7 7",
  down: "m6 9 6 6 6-6",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  toc: "M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1",
  book: "M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 8h.01",
  close: "M5 5l14 14M5 19 19 5",
  external: "M6 18 18 6M7 6h11v11",
};

function icon(name) {
  return `<svg class="guide-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}

function buildSidebar(lang, currentId) {
  const t = UI[lang];
  return STAGES.map((st) => {
    const items = GUIDES.filter((g) => g.stage === st)
      .map((g) => {
        const d = g[lang];
        const currentAttr = g.id === currentId ? ' aria-current="page"' : "";
        return `<li><a class="sidebar-link" href="./${esc(g.id)}.html"${currentAttr}><span class="s-num">${esc(g.num)}</span><span>${esc(d.shortTitle)}</span></a></li>`;
      })
      .join("\n            ");
    return `<div class="sidebar-group">
          <p class="sidebar-group-title">${esc(t.stages[st])}</p>
          <ul class="sidebar-list">
            ${items}
          </ul>
        </div>`;
  }).join("\n        ");
}

function generateIndexPage(lang) {
  const t = UI[lang];
  const counts = Object.fromEntries(STAGES.map((stage) => [stage, GUIDES.filter((g) => g.stage === stage).length]));

  const filters = [
    { id: "all", label: t.filterAll, count: GUIDES.length },
    ...STAGES.map((id) => ({ id, label: t.stages[id], count: counts[id] })),
  ]
    .map(
      (f) =>
        `<button type="button" class="guides-filter-btn" data-stage="${f.id}" aria-pressed="${f.id === "all" ? "true" : "false"}"><span>${esc(f.label)}</span><span class="filter-badge">${f.count}</span></button>`
    )
    .join("\n          ");

  const cards = GUIDES.map((g, index) => {
    const d = g[lang];
    const cover = coverFile(g, lang);
    const { width, height } = SHOTS[cover];
    // A reader can paste an error code from a troubleshooting table into search.
    const terms = d.sections.flatMap(({ comparison }) =>
      comparison?.textColumns ? comparison.rows.map(([label]) => label) : []);
    const extra = terms.length ? ` data-terms="${esc(terms.join(" "))}"` : "";
    return `<article class="guide-card" data-stage="${g.stage}"${extra}>
          <div class="guide-card-body">
            <div class="guide-card-meta">
              <span class="guide-card-num">${esc(g.num)}</span>
              <span class="guide-card-stage">${esc(t.stages[g.stage])}</span>
              <span class="guide-time">${icon("clock")}${esc(t.readTime.replace("{m}", String(g.readMin)))}</span>
            </div>
            <h2><a class="guide-card-link" href="./${esc(g.id)}.html">${formatTitle(d.title)}</a></h2>
            <p>${esc(d.summary)}</p>
            <div class="guide-tags">${d.tags.map((tag) => `<span>${esc(tag)}</span>`).join("")}</div>
          </div>
          <div class="guide-card-media">
            <img src="${lang === "en" ? "../../" : "../"}assets/guides/${esc(cover)}" width="${width}" height="${height}" alt="" loading="${index < 3 ? "eager" : "lazy"}" decoding="async">
          </div>
        </article>`;
  }).join("\n        ");

  const countText = t.countTpl.replace("{n}", String(GUIDES.length)).replace("{total}", String(GUIDES.length));
  const mainHtml = `<div class="guides-catalog">
      <header class="guides-hero">
        <div class="guides-heading">
          <span class="eyebrow" lang="en">${esc(t.heroEyebrow)}</span>
          <span class="guides-count" id="guidesCount" data-tpl="${esc(t.countTpl)}" aria-live="polite">${esc(countText)}</span>
        </div>
        <h1>${esc(t.heroTitle)}</h1>
        <p>${formatInline(t.heroLead)}</p>
      </header>
      <aside class="guides-toolbar" aria-label="${esc(t.filterLabel)}" hidden>
        <label class="guide-search">
          ${icon("search")}
          <input type="search" aria-label="${esc(t.search)}" placeholder="${esc(t.search)}" id="guideSearch">
        </label>
        <h2>${esc(t.topics)}</h2>
        <div class="guides-filters" id="stageFilters" role="group" aria-label="${esc(t.filterLabel)}">
          ${filters}
        </div>
      </aside>
      <div class="guides-grid" id="guidesGrid">
        ${cards}
        <p class="guides-empty" hidden>${esc(t.noResults)}</p>
      </div>
    </div>`;

  const altZhUrl = `${SITE_ORIGIN}/guides/`;
  const altEnUrl = `${SITE_ORIGIN}/guides/en/`;
  const canonicalUrl = lang === "zh" ? altZhUrl : altEnUrl;
  const altSwitchHref = lang === "zh" ? "./en/" : "../";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.heroTitle,
    description: t.indexDesc,
    url: canonicalUrl,
    inLanguage: t.htmlLang,
    hasPart: GUIDES.map((g) => ({
      "@type": "Article",
      headline: g[lang].title,
      url: `${canonicalUrl}${g.id}.html`,
    })),
  };

  return renderShell({
    lang,
    title: t.indexTitle,
    description: t.indexDesc,
    canonicalUrl,
    altZhUrl,
    altEnUrl,
    ogType: "website",
    ogImage: ogShotUrl(GUIDES[0], lang),
    jsonLd,
    altSwitchHref,
    mainHtml,
  });
}

function renderVolumePlanner(lang) {
  const en = lang === "en";
  const rows = [[1, 0], [1, 2], [2, 2]].map(([a1, amd]) => {
    const count = a1 + amd;
    const used = count * 50;
    const spec = `${2 / a1} OCPU / ${12 / a1} GB`;
    return `<tr data-count="${count}">
      <th scope="row">${a1} × A1${amd ? ` <span>+ ${amd} × AMD Micro</span>` : ""}
        <small>${spec}</small>
      </th>
      <td>${used} GB</td><td>${200 - used} GB</td>
    </tr>`;
  });
  return `<div class="volume-planner" lang="${UI[lang].htmlLang}">
    <div class="volume-fields" hidden>
      <label>${en ? "Boot volume per new VM (GB)" : "每台新机引导卷（GB）"}
        <input type="number" inputmode="numeric" min="1" step="1" required value="50">
      </label>
      <label>${en ? "Existing volumes in total (GB)" : "已有卷合计（GB）"}
        <input type="number" inputmode="numeric" min="0" step="1" required value="0">
      </label>
      <span role="alert" hidden>${en ? "Enter whole GB. Use at least 1 for each boot volume and 0 or more for existing volumes." : "请填整数。每台引导卷大于 0，已有卷可填 0。"}</span>
    </div>
    <table>
      <caption>${en ? "Home region · 200 GB. Capacity only, no cost estimate." : "主区域 200 GB。只算容量，不估费用。"}
        <span>${en ? "Each new VM uses a 50 GB boot volume. Existing volumes total 0 GB." : "每台新机引导卷 50 GB，已有卷合计 0 GB。"}</span>
      </caption>
      <thead><tr>
        <th scope="col">${en ? "New VMs" : "新机组合"}<small>${en ? "Specs per A1" : "A1 单机规格"}</small></th>
        <th scope="col">${en ? "Total" : "合计"}</th>
        <th scope="col">${en ? "Left" : "剩余"}</th>
      </tr></thead>
      <tbody aria-live="polite" aria-atomic="true">${rows.join("")}</tbody>
    </table>
  </div>`;
}

function renderTransferTime(lang) {
  const en = lang === "en";
  return `<div class="transfer-time" hidden>
    <label>${en ? "Seconds to receive 32 MiB" : "接收 32 MiB 用了几秒？"}
      <input type="number" inputmode="decimal" required min="0" step="any" value="6" id="elapsed-seconds">
    </label>
    <output for="elapsed-seconds" data-invalid="${en ? "Enter a time greater than zero." : "请输入大于零的秒数。"}"></output>
  </div>`;
}

function renderComparison({ caption, headings, rows, textColumns }) {
  const header = headings.map((label) => `<th scope="col">${esc(label)}</th>`).join("");
  const body = rows.map(([label, ...values]) => {
    const cells = values.map((value, index) => {
      const mobileHeading = textColumns ? `<span aria-hidden="true">${esc(headings[index + 1])}</span>` : "";
      return `<td>${mobileHeading}${esc(value)}</td>`;
    }).join("");
    return `<tr><th scope="row">${esc(label)}</th>${cells}</tr>`;
  });
  return `<table class="guide-comparison${textColumns ? " text-columns" : ""}">
    <caption>${esc(caption)}</caption>
    <thead><tr>${header}</tr></thead>
    <tbody>${body.join("")}</tbody>
  </table>`;
}

function renderDocs(groups, lang, heading) {
  const list = (docs) => `<ul>${docs.map((doc) =>
    `<li><a href="${esc(doc.url)}" target="_blank" rel="noopener noreferrer">${esc(doc[lang])}${icon("external")}</a></li>`
  ).join("")}</ul>`;
  const content = groups.length === 1 ? list(groups[0].docs) :
    `<div class="doc-groups" style="--docs-per-column: ${Math.max(...groups.map((group) => group.docs.length))}">${groups.map((group) =>
      `<div><h3>${esc(group[lang])}</h3>${list(group.docs)}</div>`
    ).join("")}</div>`;
  return `<aside class="guide-docs" id="official-docs" aria-labelledby="docs-title" tabindex="-1">
            <h2 id="docs-title">${icon("book")}${esc(heading)}</h2>
            ${content}
          </aside>`;
}

function generateArticlePage(guide, idx, lang) {
  const t = UI[lang];
  const d = guide[lang];
  const modified = guide.updated || guide.published;
  const sidebarHtml = buildSidebar(lang, guide.id);
  const docGroups = guide.docGroups || [{ docs: guide.docs }];
  const docsTitle = guide.docsLabel?.[lang] || t.docs;
  const lastPanelSection = d.sections.findLast((sec) => sec.id === "oci-start" || sec.id.startsWith("panel-"));
  const tocHtml = [...d.sections, { id: "official-docs", heading: docsTitle }]
    .map((sec) => `<a href="#${esc(sec.id)}">${esc(sec.toc || sec.heading)}</a>`)
    .join("\n            ");

  const sectionsHtml = d.sections
    .map((sec, sIdx) => {
      const parts = [`<section class="article-section" id="${esc(sec.id)}" tabindex="-1">`];
      if (sec.shot) parts.push('<div class="guide-instructions">');
      if (sec.id === "oci-start") {
        parts.push(`<div class="guide-panel-label"><img src="${lang === "en" ? "../../" : "../"}assets/brand/oci-start.svg" width="20" height="20" alt="">${esc(t.panel)}</div>`);
      }
      parts.push(`<h2>${esc(sec.heading)}</h2>`);
      if (sec.consolePath && sec.consolePath.length) {
        const crumbs = sec.consolePath
          .map((step) => `<span class="console-path-step">${esc(step)}</span>`)
          .join('<span class="console-path-sep" aria-hidden="true">→</span>');
        parts.push(`<div class="console-path" aria-label="${lang === "en" ? "Console path" : "控制台路径"}">${crumbs}</div>`);
      }
      (sec.paragraphs || []).forEach((p) => {
        parts.push(`<p>${formatInline(p)}</p>`);
      });
      if (sec.shot && !sec.steps) parts.push("</div>", renderScreenshot(sec.shot, lang));
      if (sec.list && sec.list.length) {
        parts.push(
          `<ul class="article-bullets">${sec.list.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`
        );
      }
      if (sec.steps && sec.steps.length) {
        parts.push(
          `<ol class="article-steps">${sec.steps.map((step) => `<li>${formatInline(step)}</li>`).join("")}</ol>`
        );
      }
      if (sec.shot && sec.steps) parts.push("</div>", renderScreenshot(sec.shot, lang));
      if (sec.code) {
        const codeId = `guide-code-${idx}-${sIdx}`;
        parts.push(
          `<div class="guide-code">` +
            `<div class="guide-code-head">` +
              `<span>${esc(sec.code.label || "bash")}</span>` +
              `<button type="button" class="guide-copy-btn" data-copy-target="${codeId}" data-label-copy="${esc(t.copyBtn)}" data-label-ok="${esc(t.copyOk)}" data-label-fail="${esc(t.copyFail)}">${esc(t.copyBtn)}</button>` +
            `</div>` +
            `<pre><code id="${codeId}">${esc(sec.code.content)}</code></pre>` +
          `</div>`
        );
      }
      if (sec.volumePlanner) parts.push(renderVolumePlanner(lang));
      if (sec.transferTime) parts.push(renderTransferTime(lang));
      if (sec.comparison) parts.push(renderComparison(sec.comparison));
      if (sec.callout) {
        parts.push(
          `<aside class="guide-callout" data-type="${esc(sec.callout.type || "tip")}">` +
            `<p class="guide-callout-title">${esc(sec.callout.title)}</p>` +
            `<p>${formatInline(sec.callout.text)}</p>` +
          `</aside>`
        );
      }
      if (sec === lastPanelSection) {
        const isSetup = guide.id === API_GUIDE;
        const link = isSetup ? (lang === "en" ? "../../" : "../") + "#quick-start" : `./${API_GUIDE}.html`;
        parts.push(`<a class="guide-connect" href="${link}">${esc(isSetup ? t.setup : t.connect)} →</a>`);
      }
      parts.push("</section>");
      return parts.join("\n          ");
    })
    .join("\n          ");

  const prev = idx > 0 ? GUIDES[idx - 1] : null;
  const next = idx < GUIDES.length - 1 ? GUIDES[idx + 1] : null;
  const pagerParts = ['<nav class="article-pager" aria-label="Guide pagination">'];
  if (prev) {
    pagerParts.push(
      `<a class="pager-card pager-prev" href="./${esc(prev.id)}.html">` +
        `<span class="pager-dir">${esc(t.prevLabel)}</span>` +
        `<span class="pager-title">${esc(`${prev.num} · ${prev[lang].shortTitle}`)}</span>` +
      `</a>`
    );
  }
  if (next) {
    pagerParts.push(
      `<a class="pager-card pager-next" href="./${esc(next.id)}.html">` +
        `<span class="pager-dir">${esc(t.nextLabel)}</span>` +
        `<span class="pager-title">${esc(`${next.num} · ${next[lang].shortTitle}`)}</span>` +
      `</a>`
    );
  }
  pagerParts.push("</nav>");

  const backLink = `<a class="sidebar-back" href="./">${icon("back")}${esc(t.backToAll)}</a>`;
  const readTimeText = t.readTime.replace("{m}", String(guide.readMin));

  const mainHtml = `<div class="reader-layout">
        <aside class="reader-sidebar" aria-label="${esc(t.navGuides)}">
          ${backLink}
          ${sidebarHtml}
        </aside>
        <article class="reader-article">
          <div class="mobile-reader-nav">
            <details class="mobile-chapters" name="guide-navigation">
              <summary>${icon("book")}${esc(t.chapters)}${icon("down")}</summary>
              <div class="mobile-menu">${backLink}${sidebarHtml}</div>
            </details>
            <details class="mobile-toc" name="guide-navigation">
              <summary>${icon("toc")}${esc(t.tocTitle)}${icon("down")}</summary>
              <nav class="mobile-menu" aria-label="${esc(t.tocTitle)}">${tocHtml}</nav>
            </details>
          </div>
          <header class="article-intro">
            <div>
              <div class="article-meta-bar">
                <span class="article-stage">${esc(t.stages[guide.stage])}</span>
                <span>${esc(guide.num)} / ${GUIDES.length}</span>
                <span class="guide-time">${icon("clock")}${esc(readTimeText)}</span>
                <span>${esc(t.updated)} <time datetime="${modified}">${modified}</time></span>
              </div>
              <h1>${formatTitle(d.title)}</h1>
              <p class="article-summary">${esc(d.summary)}</p>
            </div>
            <div class="author-note">
              <div class="author-note-label">${icon("info")}${esc(t.authorNote)}</div>
              <p>${formatInline(d.note)}</p>
            </div>
          </header>
          ${sectionsHtml}
          ${renderDocs(docGroups, lang, docsTitle)}
          ${pagerParts.join("\n          ")}
        </article>
        <aside class="reader-toc" aria-label="${esc(t.tocTitle)}">
          <p class="reader-toc-title">${icon("toc")}${esc(t.tocTitle)}</p>
          <nav class="toc-nav" id="articleToc">
            ${tocHtml}
          </nav>
        </aside>
      </div>
      <dialog class="shot-dialog guide-viewer" aria-label="${esc(t.preview)}">
        <div class="shot-dialog-bar">
          <a class="guide-shot-link" target="_blank" rel="noopener">${esc(t.fullSize)} ${icon("external")}</a>
          <form method="dialog"><button class="tool-btn" aria-label="${esc(t.closePreview)}" autofocus>${icon("close")}</button></form>
        </div>
        <div class="shot-dialog-body" tabindex="0"><div class="zoom-image"></div></div>
        <p class="shot-dialog-caption"></p>
      </dialog>`;

  const altZhUrl = `${SITE_ORIGIN}/guides/${guide.id}.html`;
  const altEnUrl = `${SITE_ORIGIN}/guides/en/${guide.id}.html`;
  const canonicalUrl = lang === "zh" ? altZhUrl : altEnUrl;
  const altSwitchHref = lang === "zh" ? `./en/${guide.id}.html` : `../${guide.id}.html`;
  const guidesHubUrl = lang === "zh" ? `${SITE_ORIGIN}/guides/` : `${SITE_ORIGIN}/guides/en/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: d.title,
      description: d.summary,
      url: canonicalUrl,
      articleSection: t.stages[guide.stage],
      image: articleImages(guide, lang),
      citation: docGroups.flatMap((group) => group.docs.map((doc) => doc.url)),
      inLanguage: t.htmlLang,
      datePublished: guide.published,
      dateModified: modified,
      author: { "@type": "Person", name: "doubleDimple", url: "https://github.com/doubleDimple" },
      publisher: { "@type": "Organization", name: "OCI-Start", url: `${SITE_ORIGIN}/` },
      mainEntityOfPage: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.crumbHome, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: t.crumbGuides, item: guidesHubUrl },
        { "@type": "ListItem", position: 3, name: d.shortTitle, item: canonicalUrl },
      ],
    },
  ];

  return renderShell({
    lang,
    title: [
      d.title,
      /\bOCI\b|Oracle Cloud|甲骨文云/i.test(d.title) ? "" : lang === "zh" ? "甲骨文云 OCI" : "Oracle Cloud",
      /OCI-Start/i.test(d.title) ? "" : "OCI-Start",
    ].filter(Boolean).join(" | "),
    description: d.summary,
    canonicalUrl,
    altZhUrl,
    altEnUrl,
    ogType: "article",
    ogImage: ogShotUrl(guide, lang),
    jsonLd,
    altSwitchHref,
    mainHtml,
  });
}

// Write ZH & EN directories
fs.mkdirSync(path.join(ROOT, "guides/en"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "guides/index.html"), generateIndexPage("zh"));
fs.writeFileSync(path.join(ROOT, "guides/en/index.html"), generateIndexPage("en"));

GUIDES.forEach((guide, idx) => {
  fs.writeFileSync(path.join(ROOT, `guides/${guide.id}.html`), generateArticlePage(guide, idx, "zh"));
  fs.writeFileSync(path.join(ROOT, `guides/en/${guide.id}.html`), generateArticlePage(guide, idx, "en"));
});

// Include both translations and the full-size images visible in each article.
function urlEntry(loc, zh, en, modified = latestUpdate, images = []) {
  const lines = [`    <loc>${esc(loc)}</loc>`, `    <lastmod>${modified}</lastmod>`];
  if (zh && en) {
    for (const [lang, href] of [["zh-CN", zh], ["en", en], ["x-default", zh]]) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}"/>`);
    }
  }
  for (const image of images) {
    lines.push(`    <image:image><image:loc>${esc(image)}</image:loc></image:image>`);
  }
  return `  <url>\n${lines.join("\n")}\n  </url>`;
}

const zhHub = `${SITE_ORIGIN}/guides/`;
const enHub = `${zhHub}en/`;
const sitemapEntries = [
  urlEntry(`${SITE_ORIGIN}/`),
  urlEntry(zhHub, zhHub, enHub),
  urlEntry(enHub, zhHub, enHub),
  ...GUIDES.flatMap((g) => {
    const zh = `${zhHub}${g.id}.html`;
    const en = `${enHub}${g.id}.html`;
    const modified = g.updated || g.published;
    return [
      urlEntry(zh, zh, en, modified, articleImages(g, "zh")),
      urlEntry(en, zh, en, modified, articleImages(g, "en")),
    ];
  }),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries.join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt);

// Keep the localized homepage links, headings and screenshots in the same order as the hub.
function guideHref(g) {
  const slug = esc(g.id);
  return `href="./guides/en/${slug}.html" data-href-en="./guides/en/${slug}.html" data-href-zh="./guides/${slug}.html"`;
}

function bilingual(zh, en) {
  return `<span lang="en">${esc(en)}</span><span lang="zh-CN">${esc(zh)}</span>`;
}

const featured = GUIDES.slice(0, 3).map((g) => {
  return `<article class="guide-preview-card">
            <div class="guide-preview-media">
              <img src="./assets/guides/${esc(coverFile(g, "en"))}" alt="" loading="lazy" decoding="async">
            </div>
            <div class="guide-preview-body">
              <h3><a class="guide-preview-link" ${guideHref(g)}>${bilingual(g.zh.title, g.en.title)}</a></h3>
              <p>${bilingual(g.zh.summary, g.en.summary)}</p>
            </div>
            <footer>
              <span>${esc(g.num)} · ${bilingual(UI.zh.stages[g.stage], UI.en.stages[g.stage])}</span>
              <span class="guide-preview-arrow" aria-hidden="true">→</span>
            </footer>
          </article>`;
});

const syllabus = STAGES.map((stage) => {
  const links = GUIDES.filter((g) => g.stage === stage).map((g) =>
    `<li><a ${guideHref(g)}><span>${esc(g.num)}</span>${bilingual(g.zh.shortTitle, g.en.shortTitle)}</a></li>`
  );
  return `<div class="syllabus-col">
            <h3>${bilingual(UI.zh.stages[stage], UI.en.stages[stage])}</h3>
            <ol>
              ${links.join("\n              ")}
            </ol>
          </div>`;
});

const homePath = path.join(ROOT, "index.html");
const homeHtml = fs.readFileSync(homePath, "utf8");
const homeGuides = `<!-- GUIDES_START -->
        <div class="guides-featured">
          ${featured.join("\n          ")}
        </div>
        <div class="guides-syllabus">
          ${syllabus.join("\n          ")}
        </div>
        <!-- GUIDES_END -->`;
const block = /<!-- GUIDES_START -->[\s\S]*?<!-- GUIDES_END -->/;
if (!block.test(homeHtml)) throw new Error("Missing homepage guide markers");
fs.writeFileSync(homePath, homeHtml.replace(block, () => homeGuides));

console.log(`Generated ${GUIDES.length * 2 + 2} pages, homepage guides, sitemap.xml and robots.txt`);
