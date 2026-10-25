import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (locale) =>
  JSON.parse(
    readFileSync(
      new URL(`../app/messages/${locale}.json`, import.meta.url),
      "utf8",
    ),
  );
function flatten(value, prefix = "") {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof entry === "string" ? [[path, entry]] : flatten(entry, path);
  });
}
const en = new Map(flatten(read("en")));
const fr = new Map(flatten(read("fr")));
assert.deepEqual(
  [...en.keys()].sort(),
  [...fr.keys()].sort(),
  "English and French keys must match",
);
for (const [key, value] of en) {
  assert.ok(value.trim(), `Empty English translation: ${key}`);
  assert.ok(fr.get(key).trim(), `Empty French translation: ${key}`);
  const variables = (message) =>
    [...message.matchAll(/\{(\w+)(?:[,}])/g)].map((match) => match[1]).sort();
  assert.deepEqual(
    variables(value),
    variables(fr.get(key)),
    `ICU placeholders differ: ${key}`,
  );
}
console.log(
  `Validated ${en.size} matching, non-empty English/French messages and ICU placeholders.`,
);
