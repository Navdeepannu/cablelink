import { readFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const logo = await readFile(
  new URL("../app/icon.svg", import.meta.url),
  "utf8",
);
const mark = Buffer.from(logo).toString("base64");
await mkdir(new URL("../public/assets/seo/", import.meta.url), {
  recursive: true,
});
for (const [locale, lines] of Object.entries({
  en: [
    "Network cabling.",
    "Connected spaces.",
    "Fibre optics · CCTV · Access control",
    "Montréal · Toronto · Mississauga",
  ],
  fr: [
    "Câblage réseau.",
    "Espaces connectés.",
    "Fibre optique · Vidéosurveillance · Contrôle d’accès",
    "Montréal · Toronto · Mississauga",
  ],
})) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#1F3A5F"/><rect x="64" y="64" width="88" height="88" rx="16" fill="white"/><image x="72" y="72" width="72" height="72" href="data:image/svg+xml;base64,${mark}"/><g font-family="Arial, sans-serif" fill="white"><text x="176" y="119" font-size="35" font-weight="700">CableLink Solutions</text><text x="64" y="273" font-size="68" font-weight="700">${lines[0]}</text><text x="64" y="354" font-size="68" font-weight="700">${lines[1]}</text><text x="64" y="431" font-size="30" fill="#DBE7F5">${lines[2]}</text><text x="64" y="550" font-size="28">${lines[3]}</text></g><rect x="64" y="477" width="1072" height="1" fill="#8099B7"/></svg>`;
  await sharp(Buffer.from(svg))
    .png()
    .toFile(
      new URL(`../public/assets/seo/og-${locale}.png`, import.meta.url)
        .pathname,
    );
}
console.log("Generated English/French 1200×630 CableLink social images.");
