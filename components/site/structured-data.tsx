import { business, getSiteOrigin } from "@/lib/site-config";

export function StructuredData({
  name,
  description,
  areaServed,
}: {
  name?: string;
  description?: string;
  areaServed?: string;
}) {
  const origin = getSiteOrigin();
  const organization = {
    "@type": "Organization",
    name: business.name,
    telephone: business.telephone,
    email: business.email,
    areaServed: business.areas,
    ...(origin ? { url: origin.href } : {}),
  };
  const data = name
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        areaServed: areaServed ?? business.areas,
        provider: organization,
      }
    : { "@context": "https://schema.org", ...organization, description };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Published dates and images come from the preserved public article, not the migration date. */
export function ArticleStructuredData({
  title,
  description,
  pathname,
  language,
  publishedTime,
  image,
}: {
  title: string;
  description: string;
  pathname: string;
  language: string;
  publishedTime: string | null;
  image?: string;
}) {
  const origin = getSiteOrigin();
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    inLanguage: language === "fr" ? "fr-CA" : "en-CA",
    ...(publishedTime ? { datePublished: publishedTime } : {}),
    ...(origin
      ? {
          url: new URL(pathname, origin).href,
          mainEntityOfPage: new URL(pathname, origin).href,
          ...(image ? { image: new URL(image, origin).href } : {}),
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: business.name,
      ...(origin
        ? {
            url: origin.href,
            logo: {
              "@type": "ImageObject",
              url: new URL("/apple-icon.png", origin).href,
            },
          }
        : {}),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
