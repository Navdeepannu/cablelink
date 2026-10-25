import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("published content snapshots retain unique routes and safe, single-heading markup", () => {
  const pages = JSON.parse(
    readFileSync(
      new URL("../lib/migrated-pages.json", import.meta.url),
      "utf8",
    ),
  ) as { locale: string; path: string; file: string }[];
  assert.equal(pages.length, 18);
  const keys = new Set();
  for (const page of pages) {
    const key = `${page.locale}:${page.path}`;
    assert.ok(!keys.has(key));
    keys.add(key);
    const content = JSON.parse(
      readFileSync(
        new URL(`../lib/migrated-content/${page.file}`, import.meta.url),
        "utf8",
      ),
    );
    assert.ok(content.source.startsWith("https://www.cablelinksolutions.ca/"));
    assert.ok(content.title && content.description && content.heading);
    assert.equal((content.html.match(/<h1(?:\s|>)/g) || []).length, 1, key);
    assert.ok(
      !/<(?:script|style|iframe|form|input|button|svg)\b/i.test(content.html),
      key,
    );
    assert.ok(!/\son\w+=|javascript:/i.test(content.html), key);
    assert.ok(!content.html.includes('href="#contact"'), key);
    for (const [, src] of content.html.matchAll(/<img[^>]*src="([^"]+)"/g))
      assert.ok(
        readFileSync(new URL("../public" + src, import.meta.url)).length > 0,
        src,
      );
  }
});
