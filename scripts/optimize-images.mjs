import { createRequire } from "node:module";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
const require = createRequire(import.meta.url);
// Next.js already supplies Sharp; no extra image dependency is installed.
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const output = "public/assets/optimized";
await mkdir(output, { recursive: true });
const manifest = {};
for (const directory of ["public/assets/site/services", "public/assets/location"]) {
  for (const name of (await readdir(directory)).filter(name => /\.(jpe?g|png)$/i.test(name))) {
    const source = path.join(directory, name);
    const { width, height } = await sharp(source).metadata();
    const max = Math.min(1600, width);
    const widths = [...new Set([320, 640, 960, max].filter(size => size <= max))].sort((a,b)=>a-b);
    const variants = [];
    for (const size of widths) {
      const filename = `${path.parse(name).name}-${size}.webp`;
      await sharp(source).rotate().resize({ width: size, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(output, filename));
      variants.push(`/assets/optimized/${filename} ${size}w`);
    }
    manifest[source.replace(/^public/, "")] = {
      src: `/assets/optimized/${path.parse(name).name}-${max}.webp`,
      srcSet: variants.join(", "), width, height,
    };
  }
}
await writeFile("lib/image-assets.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`Generated responsive WebP variants for ${Object.keys(manifest).length} images. Homepage hero excluded.`);
