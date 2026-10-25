import assert from "node:assert/strict";
import { test } from "node:test";
import { canonicalRequestUrl, isSiteIndexable } from "../lib/seo-policy.ts";

const production = {
  NODE_ENV: "production",
  SITE_INDEXING_ENABLED: "true",
  NEXT_PUBLIC_SITE_URL: "https://www.example.test",
};
test("indexing requires a configured and explicitly enabled production environment", () => {
  assert.equal(isSiteIndexable(production), true);
  for (const override of [
    { NODE_ENV: "development" },
    { SITE_INDEXING_ENABLED: "false" },
    { SITE_INDEXING_ENABLED: undefined },
    { NEXT_PUBLIC_SITE_URL: "" },
    { VERCEL_ENV: "preview" },
    { VERCEL_ENV: "development" },
  ])
    assert.equal(isSiteIndexable({ ...production, ...override }), false);
  assert.equal(
    isSiteIndexable({ ...production, VERCEL_ENV: "production" }),
    true,
  );
});
test("HTTPS and canonical hostname redirects preserve path and query without touching previews", () => {
  const origin = new URL(production.NEXT_PUBLIC_SITE_URL);
  assert.equal(
    canonicalRequestUrl(
      "http://example.test/fr/services/fiber-optic?source=search",
      "http",
      origin,
    )?.href,
    "https://www.example.test/fr/services/fiber-optic?source=search",
  );
  assert.equal(
    canonicalRequestUrl("http://www.example.test/fr", "https", origin),
    undefined,
  );
  assert.equal(
    canonicalRequestUrl("http://localhost:3001/fr", "http", origin),
    undefined,
  );
  assert.equal(
    canonicalRequestUrl("https://preview.example.test/fr", "https", origin),
    undefined,
  );
  assert.equal(
    canonicalRequestUrl("http://www.example.test/fr", "http", undefined),
    undefined,
  );
});
