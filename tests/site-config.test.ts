import assert from "node:assert/strict";
import { test } from "node:test";
import { getSiteOrigin } from "../lib/site-config.ts";

test("no origin is assumed before production configuration", () => {
  assert.equal(getSiteOrigin(""), undefined);
  assert.equal(getSiteOrigin("   "), undefined);
});
test("configured origin is normalized and invalid metadata origins fail clearly", () => {
  assert.equal(
    getSiteOrigin("https://example.test")?.href,
    "https://example.test/",
  );
  for (const value of [
    "example.test",
    "https://example.test/path",
    "https://example.test?query=1",
    "https://example.test#fragment",
    "https://name:password@example.test",
    "ftp://example.test",
    "http://example.test",
  ])
    assert.throws(() => getSiteOrigin(value));
});

test("HTTP is allowed for local development origins only", () => {
  assert.equal(
    getSiteOrigin("http://localhost:3000")?.href,
    "http://localhost:3000/",
  );
  assert.equal(
    getSiteOrigin("http://127.0.0.1:3000")?.href,
    "http://127.0.0.1:3000/",
  );
});
