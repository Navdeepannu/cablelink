import { getSiteOrigin } from "@/lib/site-config";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "./navigation";
import type { routing } from "./routing";

type Locale = (typeof routing.locales)[number];

export async function pageMetadata(
  locale: Locale,
  pathname: string,
  namespace:
    | "Home"
    | "StructuredCabling"
    | "NetworkSetup"
    | "CctvInstallation"
    | "FiberOptic"
    | "AccessControl"
    | "DeviceInstallation"
    | "Locations.montreal"
    | "Locations.toronto"
    | "Locations.mississauga",
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  return metadataForPage(
    locale,
    pathname,
    t("metaTitle"),
    t("metaDescription"),
  );
}

export async function metadataForPage(
  locale: Locale,
  pathname: string,
  title: string,
  description: string,
  availableLocales: readonly Locale[] = ["en", "fr"],
): Promise<Metadata> {
  const origin = getSiteOrigin();
  const seo = await getTranslations({ locale, namespace: "SEO" });
  const image = {
    url: origin
      ? new URL(`/assets/seo/og-${locale}.png`, origin).href
      : `/assets/seo/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: seo("imageAlt"),
  };
  const url = getPathname({ locale, href: pathname });
  return {
    title: title,
    description: description,
    ...(origin
      ? {
          alternates: {
            canonical: url,
            languages: {
              ...Object.fromEntries(
                availableLocales.map((language) => [
                  language,
                  getPathname({ locale: language, href: pathname }),
                ]),
              ),
              "x-default": getPathname({ locale: "en", href: pathname }),
            },
          },
        }
      : {}),
    twitter: {
      card: "summary_large_image",
      images: [image],
      title: title,
      description: description,
    },
    openGraph: {
      title: title,
      description: description,
      ...(origin ? { url: new URL(url, origin).href } : {}),
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      alternateLocale: availableLocales
        .filter((language) => language !== locale)
        .map((language) => (language === "fr" ? "fr_CA" : "en_CA")),
      siteName: "CableLink Solutions",
      images: [image],
      type: "website",
    },
  };
}
