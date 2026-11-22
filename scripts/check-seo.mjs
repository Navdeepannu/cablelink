import assert from "node:assert/strict";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { readFileSync } from "node:fs";
const base = process.env.AUDIT_BASE_URL || "http://localhost:3001";
const origin =
  process.env.AUDIT_SITE_ORIGIN || "https://www.cablelinksolutions.ca";
const indexable = process.env.AUDIT_INDEXABLE !== "false";
const decode = (text) =>
  text
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
const pathsFrom = (file) =>
  [
    ...readFileSync(new URL(file, import.meta.url), "utf8").matchAll(
      /href: "([^"]+)"/g,
    ),
  ].map((match) => match[1]);
const migrated = JSON.parse(
  readFileSync(new URL("../lib/migrated-pages.json", import.meta.url), "utf8"),
);
const paths = [
  "/",
  "/privacy",
  "/terms",
  "/accessibility",
  ...pathsFrom("../lib/site-services.ts"),
  ...pathsFrom("../lib/site-locations.ts").filter(
    (path) => !path.endsWith("brampton"),
  ),
];
const records = [
  ...paths.flatMap((path) => [
    { path, locale: "en" },
    { path, locale: "fr" },
  ]),
  ...migrated,
];
const localized = ({ path, locale }) =>
  locale === "fr" ? "/fr" + (path === "/" ? "" : path) : path;
const documents = new Map();
const titles = new Set();
const descriptions = new Set();
const meta = (html, key) => {
  const tag = [...html.matchAll(/<meta\b[^>]*>/g)]
    .map((match) => match[0])
    .find(
      (tag) =>
        tag.includes(`name="${key}"`) || tag.includes(`property="${key}"`),
    );
  return tag ? decode(tag.match(/content="([^"]*)"/)?.[1] || "") : "";
};
for (const record of records) {
  const path = localized(record);
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  documents.set(path, html);
  assert.ok(html.includes(`<html lang="${record.locale}"`), path);
  for (const tag of ["h1", "main", "footer"])
    assert.equal(
      (html.match(new RegExp(`<${tag}(?:\\s|>)`, "g")) || []).length,
      1,
      `${path}: ${tag}`,
    );
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || "");
  assert.ok(
    title && !titles.has(title),
    `${path}: missing/duplicate title ${title}`,
  );
  titles.add(title);
  const description = meta(html, "description");
  assert.ok(
    description && !descriptions.has(description),
    `${path}: missing/duplicate description`,
  );
  descriptions.add(description);
  const canonical = decode(
    [...html.matchAll(/<link\b[^>]*>/g)]
      .map((m) => m[0])
      .find((tag) => tag.includes('rel="canonical"'))
      ?.match(/href="([^"]*)"/)?.[1] || "",
  );
  assert.equal(
    new URL(canonical).href,
    new URL(path, origin).href,
    `${path}: canonical`,
  );
  assert.equal(
    new URL(meta(html, "og:url")).href,
    new URL(path, origin).href,
    `${path}: OG URL`,
  );
  assert.equal(meta(html, "og:title"), title, `${path}: OG title`);
  assert.equal(meta(html, "twitter:card"), "summary_large_image", path);
  assert.ok(
    meta(html, "robots").includes(
      indexable ? "index, follow" : "noindex, nofollow",
    ),
    `${path}: indexing`,
  );
  assert.ok(!html.includes("MISSING_MESSAGE"), path);
  const image = new URL(meta(html, "og:image"));
  assert.equal(image.protocol, "https:");
  assert.equal(image.origin, new URL(origin).origin);
  assert.ok(meta(html, "og:image:alt"), path);
  assert.equal(meta(html, "twitter:image"), image.href, path);
  const structured = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
  assert.ok(structured.length, `${path}: structured data`);
  if (record.path.startsWith("/blog/")) {
    assert.equal(meta(html, "og:type"), "article", path);
    assert.ok(
      structured.some(
        (item) => item["@type"] === "BlogPosting" && item.headline,
      ),
      path,
    );
  }
  if (record.path.startsWith("/services/")) {
    const nodes = structured.flatMap((item) => item["@graph"] ?? [item]);
    const service = nodes.find((item) => item["@type"] === "Service");
    const page = nodes.find((item) => item["@type"] === "WebPage");
    const breadcrumb = nodes.find((item) => item["@type"] === "BreadcrumbList");
    const canonicalUrl = new URL(path, origin).href;
    assert.equal(service?.url, canonicalUrl, `${path}: service URL`);
    assert.equal(
      service?.areaServed?.name,
      "Montréal",
      `${path}: service coverage`,
    );
    assert.ok(service?.name.includes("Montréal"), `${path}: service name`);
    assert.equal(
      page?.inLanguage,
      record.locale === "fr" ? "fr-CA" : "en-CA",
      path,
    );
    assert.equal(page?.mainEntity?.["@id"], service["@id"], path);
    assert.equal(breadcrumb?.itemListElement?.length, 3, path);
    assert.equal(breadcrumb.itemListElement[2].item, canonicalUrl, path);
    assert.equal(breadcrumb.itemListElement[2].name, service.name, path);
    const h1 = decode(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1] || "");
    assert.equal(h1, service.name, `${path}: visible H1 matches service`);
    const image = new URL(service.image);
    assert.equal(
      (await fetch(new URL(image.pathname, base))).status,
      200,
      path,
    );
    assert.ok(html.includes('id="related-services-heading"'), path);
  }
  const equivalent = records.some(
    (entry) => entry.path === record.path && entry.locale === "fr",
  );
  assert.equal(
    /href[Ll]ang="fr"/.test(html),
    equivalent,
    `${path}: French alternate`,
  );
  if (indexable)
    assert.ok(
      meta(html, "googlebot").includes("max-image-preview:large"),
      path,
    );
}
let checkedLinks = 0;
const assets = new Set();
const extras = new Map();
for (const [path, html] of documents) {
  for (const [, raw] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    const url = new URL(decode(raw), new URL(path, base));
    if (![new URL(base).origin, new URL(origin).origin].includes(url.origin))
      continue;
    let target = documents.get(url.pathname);
    if (!target) {
      if (!extras.has(url.pathname)) {
        const r = await fetch(new URL(url.pathname + url.search, base));
        assert.equal(r.status, 200, `${path} -> ${url.pathname}`);
        extras.set(url.pathname, await r.text());
      }
      target = extras.get(url.pathname);
    }
    if (url.hash)
      assert.ok(
        [...target.matchAll(/\bid="([^"]+)"/g)].some(
          (match) => decode(match[1]) === decodeURIComponent(url.hash.slice(1)),
        ),
        `${path}: missing anchor ${url.pathname}${url.hash}`,
      );
    checkedLinks++;
  }
  for (const [, raw] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    const url = new URL(decode(raw), base);
    if (url.origin === new URL(base).origin)
      assets.add(url.pathname + url.search);
  }
}
for (const asset of [
  ...assets,
  "/assets/seo/og-en.png",
  "/assets/seo/og-fr.png",
  "/favicon.ico",
  "/icon.svg",
  "/apple-icon.png",
])
  assert.equal((await fetch(new URL(asset, base))).status, 200, asset);
for (const record of records.filter((r) => r.locale === "en")) {
  const alias = "/en" + (record.path === "/" ? "" : record.path);
  const r = await fetch(new URL(alias, base), { redirect: "manual" });
  assert.equal(r.status, 308, alias);
  assert.equal(new URL(r.headers.get("location"), base).pathname, record.path);
}
for (const [old, current] of [
  ["fiber-optic-installation", "fiber-optic"],
  ["low-voltage", "access-control-system"],
])
  for (const prefix of ["", "/en", "/fr"]) {
    const r = await fetch(
      new URL(`${prefix}/services/${old}?source=legacy`, base),
      { redirect: "manual" },
    );
    assert.equal(r.status, 308);
    const target = new URL(r.headers.get("location"), base);
    assert.equal(
      target.pathname,
      `${prefix === "/fr" ? "/fr" : ""}/services/${current}`,
    );
    assert.equal(target.search, "?source=legacy");
  }
const legacyInventory = JSON.parse(
  readFileSync(
    new URL("../lib/legacy-url-inventory.json", import.meta.url),
    "utf8",
  ),
);
for (const url of legacyInventory.urls) {
  const response = await fetch(new URL(new URL(url).pathname, base));
  assert.equal(
    response.status,
    /service-areas\/(toronto|mississauga|brampton)$/.test(new URL(url).pathname)
      ? 404
      : 200,
    `legacy URL: ${url}`,
  );
}
const sitemap = await (await fetch(new URL("/sitemap.xml", base))).text();
assert.equal((sitemap.match(/<loc>/g) || []).length, records.length);
for (const record of records)
  assert.ok(
    sitemap.includes(new URL(localized(record), origin).href),
    localized(record),
  );
const robots = await (await fetch(new URL("/robots.txt", base))).text();
assert.ok(robots.includes(indexable ? "Allow: /" : "Disallow: /"));
if (indexable) {
  assert.ok(robots.includes("Disallow: /api/"));
  assert.ok(robots.includes(new URL("/sitemap.xml", origin).href));
}
const llmsResponse = await fetch(new URL("/llms.txt", base));
assert.equal(llmsResponse.status, 200);
assert.ok(llmsResponse.headers.get("content-type").includes("text/plain"));
const llms = await llmsResponse.text();
assert.ok(llms.startsWith("# CableLink Solutions"));
for (const [, href] of llms.matchAll(/\]\((https:[^)]+)\)/g)) {
  const url = new URL(href);
  assert.ok(documents.has(url.pathname), `llms: ${url.pathname}`);
}
for (const path of [
  "/does-not-exist",
  "/fr/does-not-exist",
  "/service-areas/toronto",
  "/fr/service-areas/toronto",
  "/service-areas/mississauga",
  "/fr/service-areas/mississauga",
  "/service-areas/brampton",
  "/fr/service-areas/brampton",
]) {
  const r = await fetch(new URL(path, base));
  assert.equal(r.status, 404, path);
  assert.ok((await r.text()).includes('content="noindex"'), path);
}
const api = await fetch(new URL("/api/leads", base), { method: "GET" });
assert.ok(api.headers.get("x-robots-tag")?.includes("noindex")); // No POST and no email/WhatsApp delivery.
// Node fetch may normalize Host; use the HTTP client for proxy-header simulation.
const requestHeaders = (path, headers) =>
  new Promise((resolve, reject) => {
    const target = new URL(path, base);
    const request = (target.protocol === "https:" ? httpsRequest : httpRequest)(
      target,
      { headers },
      (response) => {
        response.resume();
        resolve({ status: response.statusCode, headers: response.headers });
      },
    );
    request.on("error", reject);
    request.end();
  });
const canonicalHost = new URL(origin).hostname;
const apex = canonicalHost.replace(/^www\./, "");
const local = ["localhost", "127.0.0.1", "[::1]"].includes(
  new URL(base).hostname,
);
for (const host of [canonicalHost, apex]) {
  const path = "/fr?source=https-check";
  const r = local
    ? await requestHeaders(path, { Host: host, "x-forwarded-proto": "http" })
    : await requestHeaders(`http://${host}${path}`, {});
  assert.ok([301, 308].includes(r.status));
  assert.equal(new URL(r.headers.location).href, new URL(path, origin).href);
}
const secure = await requestHeaders(
  "/fr",
  local ? { Host: canonicalHost, "x-forwarded-proto": "https" } : {},
);
assert.equal(secure.status, 200);
assert.ok(
  secure.headers["strict-transport-security"]?.includes("max-age=31536000"),
);
console.log(
  `PASS: ${records.length} pages; unique metadata, index policy, canonicals/hreflang, OG/Twitter images, ${checkedLinks} internal links and anchors, ${assets.size} image URLs, sitemap, robots, llms.txt, ${legacyInventory.urls.length} legacy URLs (including intentional location retirements), permanent legacy redirects, 404 noindex, API noindex, HTTPS/host redirects and HSTS. No form submission performed.`,
);
