import manifest from "./image-assets.json";

type ResponsiveAsset = { src: string; srcSet: string; width: number; height: number };

export function imageAsset(source: string): ResponsiveAsset {
  const asset = (manifest as Record<string, ResponsiveAsset>)[source];
  if (!asset) throw new Error(`No responsive image asset for ${source}`);
  return asset;
}
