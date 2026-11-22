import { getPathname } from "@/app/i18n/navigation";
import { business, getSiteOrigin } from "@/lib/site-config";

/** Service facts and breadcrumbs match the visible page; no office, review or price is invented. */
export function ServicePageStructuredData({
  name,
  description,
  pathname,
  language,
  image,
  homeLabel,
  servicesLabel,
}: {
  name: string;
  description: string;
  pathname: string;
  language: "en" | "fr";
  image: string;
  homeLabel: string;
  servicesLabel: string;
}) {
  const origin = getSiteOrigin();
  // Absolute entity IDs are emitted only when the production origin is configured.
  if (!origin) return null;
  const url = new URL(getPathname({ locale: language, href: pathname }), origin)
    .href;
  const home = new URL(getPathname({ locale: language, href: "/" }), origin)
    .href;
  const serviceId = `${url}#service`;
  const breadcrumbId = `${url}#breadcrumb`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId,
        url,
        name,
        description,
        serviceType: name,
        image: new URL(image, origin).href,
        areaServed: {
          "@type": "City",
          name: "Montréal",
          containedInPlace: { "@type": "AdministrativeArea", name: "Québec" },
        },
        provider: {
          "@type": "Organization",
          "@id": `${origin.href}#organization`,
          name: business.name,
          url: origin.href,
          telephone: business.telephone,
          email: business.email,
        },
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name,
        description,
        inLanguage: language === "fr" ? "fr-CA" : "en-CA",
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeLabel, item: home },
          {
            "@type": "ListItem",
            position: 2,
            name: servicesLabel,
            item: `${home}#services`,
          },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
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
