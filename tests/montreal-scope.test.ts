import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { test } from "node:test";
import {
  legalContent,
  legalApprovalDate,
  privacyContact,
} from "../lib/legal-content.ts";
import { siteLocations } from "../lib/site-locations.ts";
import { retiredLocationPaths } from "../lib/retired-locations.ts";
import { business } from "../lib/site-config.ts";
test("advertised geography and contact details match owner confirmation", () => {
  assert.deepEqual(
    siteLocations.map((x) => x.slug),
    ["montreal"],
  );
  assert.deepEqual(business.areas, ["Montréal, Québec"]);
  assert.equal(business.telephone, "+19059654088");
  assert.equal(privacyContact?.email, "info@cablelinksolutions.ca");
  assert.ok(privacyContact?.title.en.includes("Tushar Narang"));
  assert.equal(legalApprovalDate, null);
});
test("both languages and preserved content have no obsolete advertised coverage", () => {
  const banned = /Toronto|Ontario|Mississauga|Brampton|\bGTA\b|AODA/i;
  for (const lang of ["en", "fr"]) {
    const text = readFileSync(
      new URL(`../app/messages/${lang}.json`, import.meta.url),
      "utf8",
    );
    assert.ok(!banned.test(text), lang);
    assert.ok(!banned.test(JSON.stringify(legalContent[lang as "en" | "fr"])));
  }
  for (const file of readdirSync(
    new URL("../lib/migrated-content", import.meta.url),
  )) {
    const { html, title, description } = JSON.parse(
      readFileSync(
        new URL(`../lib/migrated-content/${file}`, import.meta.url),
        "utf8",
      ),
    );
    assert.ok(!banned.test(html + title + description), file);
    assert.ok(!/owner must|propriétaire doit confirmer|TODO/i.test(html), file);
  }
});

test("retired location routes have no dedicated page remaining", () => {
  assert.equal(retiredLocationPaths.length, 3);
  for (const path of retiredLocationPaths)
    assert.equal(
      existsSync(new URL(`../app/[locale]${path}/page.tsx`, import.meta.url)),
      false,
    );
});
