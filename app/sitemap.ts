import { legalPaths } from "@/lib/legal-routes";
import { migratedPages } from "@/lib/migrated-pages";
import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site-config";
import { siteLocations } from "@/lib/site-locations";
import { siteServices } from "@/lib/site-services";
import { getPathname } from "@/app/i18n/navigation";
import { routing } from "@/app/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const entries = [
    ...[
      "/",
      ...legalPaths,
      ...siteServices.map((service) => service.href),
      ...siteLocations.map((location) => location.href),
    ].flatMap((path) => routing.locales.map((locale) => ({ path, locale }))),
    ...migratedPages.map(({ path, locale }) => ({ path, locale })),
  ];
  return entries.map(({ path, locale }) => {
    const available = entries.filter((entry) => entry.path === path);
    const languages = Object.fromEntries(
      available.map((entry) => [
        entry.locale,
        new URL(getPathname({ locale: entry.locale, href: path }), origin).href,
      ]),
    );
    return {
      url: new URL(getPathname({ locale, href: path }), origin).href,
      alternates: {
        languages: { ...languages, "x-default": languages.en ?? languages.fr },
      },
    };
  });
}
