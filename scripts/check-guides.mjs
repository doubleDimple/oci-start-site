// Test the static output without executing the site's JavaScript.
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("../", import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, root), "utf8");
const origin = "https://" + read("CNAME").trim();
const home = origin + "/";
const robots = read("robots.txt");
assert.match(robots, /^User-agent: \*\s+Allow: \/$/m);
assert.doesNotMatch(robots, /^Disallow:\s*\//im);
assert(robots.includes("Sitemap: " + home + "sitemap.xml"));

const sitemap = new Map();
const matches = (source, regex) => Array.from(source.matchAll(regex), (m) => m[1]);
for (const entry of matches(read("sitemap.xml"), /<url>([\s\S]+?)<\/url>/g)) {
  const [loc] = matches(entry, /<loc>([^<]+)<\/loc>/g);
  assert(loc && !sitemap.has(loc), "Missing or duplicate URL " + loc);
  sitemap.set(loc, entry);
}

// Files, sitemap entries and pages reachable via real anchors must agree.
const expected = new Set([home]);
for (const dir of ["guides/", "guides/en/"]) {
  for (const file of fs.readdirSync(new URL(dir, root))) {
    if (file.endsWith(".html")) expected.add(home + dir + (file === "index.html" ? "" : file));
  }
}
assert.deepEqual(new Set(sitemap.keys()), expected, "Check sitemap coverage");
const titles = new Set();
const summaries = new Set();
const images = new Set();
const discovered = new Set([home]);
for (const url of discovered) {
  const path = url.slice(home.length);
  const html = read(path.endsWith(".html") ? path : path + "index.html");
  const entry = sitemap.get(url);
  for (const href of matches(html, /<a\b[^>]*?\shref="([^"]+)"/g)) {
    const link = new URL(href, url);
    if (link.origin !== origin || !/^\/guides\/(en\/)?([\w-]+\.html)?$/.test(link.pathname)) continue;
    const target = link.origin + link.pathname;
    assert(expected.has(target), url + " links to missing page " + target);
    discovered.add(target);
  }
  assert(html.includes('<link rel="canonical" href="' + url + '">'), "Canonical URL " + url);
  assert.doesNotMatch(html, /\b(noindex|nofollow)\b/i, url);
  assert.equal(matches(html, /<h1\b([^>]*)>/g).length, 1, url);
  const [title] = matches(html, /<title>([^<]+)<\/title>/g);
  const [summary] = matches(html, /<meta name="description" content="([^"]+)"/g);
  assert(title && !titles.has(title), "Missing or duplicate title " + url);
  assert.doesNotMatch(title, /OCI-Start.*\| OCI-Start$/i, "Redundant brand suffix " + url);
  assert(summary && !summaries.has(summary), "Missing or duplicate description " + url);
  titles.add(title);
  summaries.add(summary);
  if (url === home) continue;

  const zh = url.replace("/guides/en/", "/guides/");
  const en = zh.replace("/guides/", "/guides/en/");
  for (const [lang, target] of [["zh-CN", zh], ["en", en], ["x-default", zh]]) {
    const alternate = 'rel="alternate" hreflang="' + lang + '" href="' + target + '"';
    assert(expected.has(target) && html.includes(alternate) && entry.includes(alternate), url + " " + lang);
  }
  const data = matches(html, /<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)
    .flatMap((raw) => JSON.parse(raw));
  const page = data.find((item) => item.url === url);
  assert.equal(page?.inLanguage, url === zh ? "zh-CN" : "en", url);
  if (url.endsWith("/")) {
    assert.equal(page["@type"], "CollectionPage", url);
    const cards = matches(html, /<a class="guide-card-link" href="([^"]+)"/g);
    const numbers = matches(html, /<span class="guide-card-num">(\d+)<\/span>/g);
    assert.equal(cards[0], "./first-day-account.html", "New account guide must come first at " + url);
    assert.deepEqual(numbers, cards.map((_, i) => String(i + 1).padStart(2, "0")), "Guide numbering at " + url);
    assert.deepEqual(page.hasPart.map((part) => part.url), cards.map((href) => new URL(href, url).href),
      "Structured guide order at " + url);
    continue;
  }
  assert.equal(page["@type"], "Article", url);
  const [references] = matches(html, /<aside class="guide-docs"[^>]*>([\s\S]*?)<\/aside>/g);
  assert(references && page.citation.length, "Missing documentation at " + url);
  const docs = matches(references, /<a href="([^"]+)"/g).map((href) => href.replaceAll("&amp;", "&"));
  assert.deepEqual(docs, page.citation, "Documentation must match article citations at " + url);
  assert.equal(new Set(docs).size, docs.length, "Duplicate documentation URL at " + url);
  const [outline] = matches(html, /<nav class="toc-nav"[^>]*>([\s\S]*?)<\/nav>/g);
  const sections = matches(html, /<(?:section class="article-section"|aside class="guide-docs") id="([^"]+)"/g);
  assert.deepEqual(matches(outline, /href="#([^"]+)"/g), sections, "Article outline at " + url);
  assert(data.some((item) => item["@type"] === "BreadcrumbList" && item.itemListElement.at(-1).item === url), url);
  assert(page.datePublished <= page.dateModified && entry.includes("<lastmod>" + page.dateModified + "</lastmod>"), url);
  const photos = matches(html, /<img [^>]*?src="([^"]*\/assets\/guides\/[^"]+)"[^>]*?alt="[^"]+"/g)
    .map((src) => new URL(src, url).href);
  assert(photos.length > 0, "Missing guide images " + url);
  assert.deepEqual(new Set(photos), new Set(page.image), url);
  assert.deepEqual(new Set(photos), new Set(matches(entry, /<image:loc>([^<]+)<\/image:loc>/g)), url);
  for (const photo of photos) {
    assert(photo.startsWith(home) && fs.existsSync(new URL(photo.slice(home.length), root)), photo);
    images.add(photo);
  }
}
assert.deepEqual(discovered, expected, "Check static links from the homepage");
console.log("Verified", discovered.size, "crawlable pages and", images.size, "images.");
