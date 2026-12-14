import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import nextEnv from "@next/env";
import { defaultPriceFixtures, gstTotalFixtures, verifiedRateFixtures } from "./check-festive-pricing.mjs";

nextEnv.loadEnvConfig(process.cwd(), false);
const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.exploreyatri.com").origin;
const appDirectory = path.resolve(".next/server/app");

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const results = await Promise.all(entries.map(entry => {
    const location = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(location) : Promise.resolve(entry.name.endsWith(".html") ? [location] : []);
  }));
  return results.flat();
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
}

function priceText(amount, decimals = false) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(amount);
}

const sitemap = await readFile(path.join(appDirectory, "sitemap.xml.body"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).href);
assert(sitemapUrls.length > 9, "The production sitemap must include detail pages.");
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, "Sitemap URLs must be unique.");
assert(sitemapUrls.every(url => new URL(url).origin === origin), "Sitemap host must match the configured domain.");
const sitemapEntries = new Map([...sitemap.matchAll(/<url>(.*?)<\/url>/gs)]
  .map(match => [new URL(match[1].match(/<loc>(.*?)<\/loc>/)[1]).href, match[1]]));
for (const entry of sitemapEntries.values()) {
  for (const match of entry.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
    const imageUrl = new URL(match[1]);
    assert.equal(imageUrl.origin, origin, "Sitemap images must use the canonical origin.");
    await readFile(path.join("public", decodeURIComponent(imageUrl.pathname)));
  }
}

const robots = await readFile(path.join(appDirectory, "robots.txt.body"), "utf8");
assert(robots.includes("Allow: /"), "Production robots.txt must allow crawling.");
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`), "Robots must reference the production sitemap.");
assert(robots.includes(`Host: ${origin}`), "Robots must identify the configured canonical host.");
assert(!/^Disallow: \/$/m.test(robots), "The public website must not block all crawlers.");

const festivePath = "/christmas-new-year-tours";
const festiveUrl = `${origin}${festivePath}`;
const festiveSitemapEntries = [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)]
  .map(match => match[1])
  .filter(entry => {
    const location = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
    return location === festiveUrl || location?.startsWith(`${festiveUrl}/`);
  });
assert.equal(festiveSitemapEntries.length, 14, "Sitemap must include the festive collection and all 13 package pages.");
const festiveImageUrls = new Set();
for (const entry of festiveSitemapEntries) {
  assert(/<lastmod>\d{4}-\d{2}-\d{2}(?:T.*?)?<\/lastmod>/.test(entry), "Festive content must have a stable last-modified date.");
  const images = [...entry.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(match => new URL(match[1]));
  assert(images.length > 0, "Festive sitemap entries must include images.");
  for (const image of images) {
    assert.equal(image.origin, origin, "Festive image URLs must use the canonical origin.");
    assert(image.pathname.startsWith("/images/festive/"), "Festive pages must use the new festive image collection.");
    festiveImageUrls.add(image.href);
  }
}
for (const url of festiveImageUrls) {
  const image = await readFile(path.join("public", decodeURIComponent(new URL(url).pathname)));
  assert.equal(image.subarray(0, 4).toString(), "RIFF", `Expected an optimized WebP image: ${url}`);
  assert.equal(image.subarray(8, 12).toString(), "WEBP", `Expected an optimized WebP image: ${url}`);
}

const titles = new Set();
const canonicalUrls = new Set();
const blogUrls = new Set();
const blogModifiedDates = [];
for (const file of await htmlFiles(appDirectory)) {
  if (path.basename(file) === "_global-error.html") continue;
  const html = await readFile(file, "utf8");
  const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => attributes(match[0]));
  if (file.includes("_not-found")) {
    assert(meta.some(tag => tag.name === "robots" && tag.content.includes("noindex")), "404 pages must be noindex.");
    continue;
  }
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title, `Missing title: ${file}`);
  assert(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  assert(!title.includes("| ExploreYatri | ExploreYatri"), `Duplicated brand suffix: ${file}`);
  assert(meta.some(tag => tag.name === "description" && tag.content), `Missing description: ${file}`);
  assert(!meta.some(tag => tag.name === "robots" && tag.content.includes("noindex")), `Public page incorrectly noindex: ${file}`);

  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0])).filter(tag => tag.rel === "canonical");
  assert.equal(canonicals.length, 1, `Expected one canonical: ${file}`);
  const canonical = new URL(canonicals[0].href).href;
  assert(sitemapUrls.includes(canonical), `Canonical missing from sitemap: ${canonical}`);
  assert(!canonicalUrls.has(canonical), `Duplicate canonical: ${canonical}`);
  canonicalUrls.add(canonical);
  assert.equal(new URL(meta.find(tag => tag.property === "og:url")?.content).href, canonical, `OG URL differs from canonical: ${file}`);
  for (const field of ["og:title", "og:description", "og:image"]) assert(meta.some(tag => tag.property === field && tag.content), `Missing ${field}: ${file}`);
  assert(meta.some(tag => tag.name === "twitter:card" && tag.content === "summary_large_image"), `Missing Twitter preview: ${file}`);
  assert((html.match(/<h1\b/g) || []).length === 1, `Expected one main heading: ${file}`);

  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  assert(scripts.length, `Missing JSON-LD: ${file}`);
  for (const schema of scripts) {
    assert.equal(schema["@context"], "https://schema.org");
    if (schema["@type"] === "BreadcrumbList") assert.equal(schema.itemListElement.at(-1).item, canonical, `Breadcrumb differs from canonical: ${file}`);
    if (schema["@type"] === "BlogPosting") {
      assert(schema.datePublished && schema.dateModified && schema.author && schema.publisher, `Incomplete article markup: ${file}`);
      assert.equal(schema.mainEntityOfPage?.["@id"], canonical, `Article URL differs from canonical: ${file}`);
      assert.equal(schema.image, meta.find(tag => tag.property === "og:image")?.content, `Article and social images differ: ${file}`);
      assert.equal(schema.image, meta.find(tag => tag.name === "twitter:image")?.content, `Article and Twitter images differ: ${file}`);
      const entry = sitemapEntries.get(canonical);
      assert(entry.includes(`<image:loc>${schema.image}</image:loc>`), `Article image missing from sitemap: ${file}`);
      const sitemapModified = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
      assert.equal(new Date(sitemapModified).toISOString(), schema.dateModified, `Article and sitemap update dates differ: ${file}`);
      blogUrls.add(canonical);
      blogModifiedDates.push(schema.dateModified);
    }
  }

  const pagePath = new URL(canonical).pathname;
  if (pagePath === festivePath || pagePath.startsWith(`${festivePath}/`)) {
    const socialImage = new URL(meta.find(tag => tag.property === "og:image")?.content);
    assert(socialImage.pathname.startsWith("/images/festive/"), `Festive social preview must use a new image: ${file}`);
    assert(festiveImageUrls.has(socialImage.href), `Social image missing from festive image sitemap: ${file}`);
    assert(meta.some(tag => tag.property === "og:image:alt" && tag.content), `Missing festive social image description: ${file}`);
    assert.equal(meta.find(tag => tag.name === "twitter:image")?.content, socialImage.href, `Twitter and Open Graph images differ: ${file}`);
    assert(meta.some(tag => tag.name === "viewport" && tag.content.includes("width=device-width")), `Missing responsive viewport: ${file}`);
    assert(!html.includes("/images/optimized/packages/"), `An old package image remains on a festive page: ${file}`);
    if (pagePath === festivePath) {
      assert(title.includes("2026") && title.includes("2027"), "Festive collection title must identify both holiday years.");
      const collection = scripts.find(schema => schema["@type"] === "CollectionPage");
      assert.equal(collection?.mainEntity?.itemListElement?.length, 13, "Festive collection markup must list all 13 packages.");
      assert.equal((html.match(/<article\b/g) || []).length, 13, "All festive cards must render for search engines.");
      const cards = [...visibleHtml.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
      for (const [slug, amount] of defaultPriceFixtures) {
        const card = cards.find(content => content.includes(`data-price-summary="${slug}"`));
        assert(card, `Missing visible price on the ${slug} card.`);
        const summary = card.match(/data-price-summary="[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1];
        assert(summary?.includes(priceText(amount)), `Wrong card starting price: ${slug}`);
        assert(card.includes("Indicative / person") && card.includes("+5% GST"), `Missing card price basis/tax note: ${slug}`);
      }
    } else {
      const trip = scripts.find(schema => schema["@type"] === "TouristTrip");
      assert(trip?.itinerary?.itemListElement?.length > 0, `Missing day-wise trip markup: ${file}`);
      assert.equal(trip.image, socialImage.href, `Trip schema and social preview images differ: ${file}`);
      assert.equal(trip.offers, undefined, `Reference estimates must not be represented as confirmed sale offers: ${file}`);
      const slug = pagePath.slice(festivePath.length + 1);
      const fixture = defaultPriceFixtures.find(([packageSlug]) => packageSlug === slug);
      const summary = visibleHtml.match(/data-price-summary="[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1];
      assert(summary?.includes(priceText(fixture?.[1])), `Missing visible package starting price: ${file}`);
      assert(visibleHtml.includes("Indicative prices are per person, excluding 5% GST"), `Missing detail price basis/tax note: ${file}`);
      const variants = verifiedRateFixtures.filter(([packageSlug]) => packageSlug === slug);
      assert.equal((visibleHtml.match(/data-price-variant="/g) || []).length, variants.length, `Missing or duplicated price versions: ${file}`);
      for (const [, id, , , ...rates] of variants) {
        const panel = visibleHtml.match(new RegExp(`data-price-variant="${id}"[^>]*>([\\s\\S]*?)<\\/dl>`))?.[1];
        assert(panel, `Missing visible sharing-price panel: ${id}`);
        for (const amount of rates.filter(value => value !== null)) {
          assert(panel.includes(priceText(amount)), `Missing source base price in ${id}: ${amount}`);
          assert(panel.includes(priceText(gstTotalFixtures.get(amount), true)), `Missing exact GST-inclusive price in ${id}: ${amount}`);
        }
        assert.equal((panel.match(/On request/g) || []).length, rates.filter(value => value === null).length, `Unquoted sharing prices must remain on request: ${id}`);
      }
    }
  }
}
assert.equal(canonicalUrls.size, sitemapUrls.length, "Every sitemap URL must correspond to a rendered public page.");

const blogsHtml = await readFile(path.join(appDirectory, "blogs.html"), "utf8");
const blogsSchema = [...blogsHtml.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  .map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "CollectionPage");
assert.deepEqual(new Set(blogsSchema?.mainEntity?.itemListElement?.map(item => item.url)), blogUrls, "Blog collection must list every published article.");
if (blogModifiedDates.length) {
  const listingModified = sitemapEntries.get(`${origin}/blogs`)?.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
  assert.equal(new Date(listingModified).toISOString(), [...blogModifiedDates].sort().at(-1), "Blog listing update date must follow the latest article update.");
}

const homeHtml = await readFile(path.join(appDirectory, "index.html"), "utf8");
const homeLinks = [...homeHtml.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]));
assert(homeLinks.some(link => link.rel === "icon" && link.href.startsWith("/favicon.ico")), "Homepage must declare the ICO favicon.");
for (const [rel, href, size] of [["icon", "/icon-96.png", 96], ["apple-touch-icon", "/apple-touch-icon.png", 180]]) {
  assert(homeLinks.some(link => link.rel === rel && link.href === href && link.sizes === `${size}x${size}`), `Missing sized icon: ${href}`);
  const icon = await readFile(path.join("public", href));
  assert.equal(icon.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `Expected PNG icon: ${href}`);
  assert.equal(icon.readUInt32BE(16), size);
  assert.equal(icon.readUInt32BE(20), size);
}
const favicon = await readFile(path.join(appDirectory, "favicon.ico.body"));
assert.equal(favicon.readUInt16LE(0), 0);
assert.equal(favicon.readUInt16LE(2), 1, "Favicon route must serve an ICO image.");
assert(favicon.readUInt16LE(4) > 0, "Favicon must contain image frames.");

const image = await readFile(path.join(appDirectory, "share-image.body"));
assert.equal(image.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "Social preview must be a real PNG.");
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
console.log(`SEO checks passed: ${canonicalUrls.size} pages, robots.txt, sitemap images, ${blogUrls.size} blog articles and collection dates, favicons, 14 festive routes with ${festiveImageUrls.size} image assets, visible indicative prices/GST, structured data and 1200×630 social image.`);
