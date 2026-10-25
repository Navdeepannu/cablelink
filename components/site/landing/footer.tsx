import { getTranslations } from "next-intl/server";
import { Link } from "@/app/i18n/navigation";
import { siteLocations } from "@/lib/site-locations";
import { Phone } from "lucide-react";
import { cacheLife } from "next/cache";

import { Container } from "../container";
import { Logo } from "../logo";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

export async function Footer() {
  const t = await getTranslations("Footer");
  const navigationLabels = await getTranslations("Navigation");

  const navigation = [
    { label: t("services"), href: "/#services" },
    { label: t("whyUs"), href: "/#why-choose-us" },
    { label: t("serviceArea"), href: "/#service-areas" },
    { label: t("faqs"), href: "/#faqs" },
    { label: t("contact"), href: "/#contact" },
    { label: t("blog"), href: "/blog" },
    { label: t("projects"), href: "/projects" },
  ];

  const year = await getCurrentYear();

  return (
    <footer className="border-border bg-muted/30 border-t">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-x-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8 lg:py-16 xl:gap-12">
          {/* Brand */}
          <div className="col-span-2 min-w-0 space-y-5 lg:col-span-1">
            <Logo />

            <p className="text-muted-foreground max-w-sm text-sm leading-7">
              {t("description")}
            </p>

            <p className="text-muted-foreground text-sm">{t("based")}</p>
          </div>

          {/* Quick Links */}
          <nav aria-label={t("navigation")} className="min-w-0">
            <h3 className="mb-5 text-sm font-semibold">{t("links")}</h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground text-sm underline-offset-4 transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <nav aria-label={navigationLabels("locations")} className="min-w-0">
            <h3 className="mb-5 text-sm font-semibold">
              {navigationLabels("locations")}
            </h3>

            <ul className="space-y-3">
              {siteLocations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={location.href}
                    className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center text-sm underline-offset-4 transition-colors hover:underline"
                  >
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <h3 className="mb-5 text-sm font-semibold">{t("getInTouch")}</h3>

            <p className="text-muted-foreground mb-5 max-w-52 text-sm leading-6">
              {t("project")}
            </p>

            <a
              href="tel:+19059654088"
              className="border-input bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              +1 (905) 965-4088
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-border text-muted-foreground flex flex-col gap-3 border-t py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year })}</p>
          <nav
            aria-label={t("links")}
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {(["privacy", "terms", "accessibility"] as const).map((page) => (
              <Link
                key={page}
                href={`/${page}`}
                className="inline-flex min-h-8 items-center underline-offset-4 hover:underline"
              >
                {t(page)}
              </Link>
            ))}
          </nav>
          <p>{t("serving")}</p>
        </div>
      </Container>
    </footer>
  );
}
