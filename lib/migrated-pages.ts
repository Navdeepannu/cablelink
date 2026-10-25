import pages from "./migrated-pages.json";

export const migratedPages = pages as readonly {
  locale: "en" | "fr";
  path: string;
  file: string;
}[];
export const migratedPaths = [
  ...new Set(migratedPages.map(({ path }) => path)),
];
