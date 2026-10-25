import { locale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { routing } from "@/app/i18n/routing";
import { pageMetadata } from "@/app/i18n/metadata";
import { Link } from "@/app/i18n/navigation";
import { findLocation, siteLocations } from "@/lib/site-locations";
import { siteServices } from "@/lib/site-services";
import { business } from "@/lib/site-config";
import { Container } from "@/components/site/container";
import { SectionHeader } from "@/components/site/section-header";
import { StructuredData } from "@/components/site/structured-data";
import { Button, buttonVariants } from "@/components/ui/button";

type City = Exclude<(typeof siteLocations)[number]["slug"], "brampton">;

export async function locationMetadata(city: City) {
  const location = findLocation(city);
  const language = await locale();
  if (!location || !hasLocale(routing.locales, language)) notFound();
  return pageMetadata(language, location.href, `Locations.${city}`);
}

export async function LocationDetailPage({ city }: { city: City }) {
  const location = findLocation(city);
  if (!location) notFound();
  const t = await getTranslations(`Locations.${city}`);
  const common = await getTranslations("Locations");
  const services = await getTranslations("Services");
  const navigation = await getTranslations("Navigation");
  const servicePages = await getTranslations("ServicePages");

  return (
    <main id="main-content" tabIndex={-1} className="pt-18">
      <StructuredData
        name={t("title")}
        description={t("metaDescription")}
        areaServed={t("city")}
      />
      <section className="border-border bg-muted/30 border-b py-12 md:py-20">
        <Container>
          <nav
            aria-label={servicePages("breadcrumb")}
            className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
          >
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center underline-offset-4 hover:underline"
            >
              {common("home")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#service-areas"
              className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center underline-offset-4 hover:underline"
            >
              {navigation("locations")}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t("city")}</span>
          </nav>
          <p className="text-brand mb-4 text-sm font-medium">{t("region")}</p>
          <h1 className="leading-tighter max-w-4xl text-4xl font-medium tracking-tight text-balance wrap-break-word sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="text-muted-foreground mt-6 max-w-3xl text-lg leading-relaxed">
            {t("intro")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact">
              <Button
                variant="default"
                size="lg"
                className="h-auto min-h-11 rounded-full px-3"
              >
                {common("quote")}
                <ArrowUpRight aria-hidden="true" data-icon="inline-end px-2" />
              </Button>
            </Link>
            <a
              href={`tel:${business.telephone}`}
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-auto min-h-11 rounded-full py-3 whitespace-normal",
              })}
            >
              <Phone aria-hidden="true" data-icon="inline-start" />
              {common("call")}
            </a>
          </div>
        </Container>
      </section>
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow={common("eyebrow")}
            subheading={common("planningTitle")}
            description={t("context")}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <article
                key={index}
                className="border-border rounded-2xl border p-6"
              >
                <h3 className="mb-3 text-xl font-medium tracking-tight">
                  {t(`planning.${index}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-7">
                  {t(`planning.${index}.text`)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-muted/30 py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow={t("city")}
            subheading={common("servicesTitle")}
            description={common("servicesDescription")}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteServices.map((service) => (
              <article
                key={service.href}
                className="bg-background border-border flex flex-col gap-4 rounded-2xl border p-6"
              >
                <h3 className="text-xl font-medium tracking-tight">
                  <Link
                    href={service.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {services(service.titleKey)}
                  </Link>
                </h3>
                <p className="text-muted-foreground text-sm leading-7">
                  {services(service.descriptionKey)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="mb-6 text-3xl font-medium tracking-tight sm:text-4xl">
                {common("processTitle")}
              </h2>
              <p className="text-muted-foreground leading-8">
                {common("processDescription")}
              </p>
              <h2 className="mt-12 mb-6 text-3xl font-medium tracking-tight">
                {common("faqTitle", { city: t("city") })}
              </h2>
              <dl className="flex flex-col gap-8">
                {[0, 1].map((index) => (
                  <div key={index}>
                    <dt className="font-medium">
                      {t(`faqs.${index}.question`)}
                    </dt>
                    <dd className="text-muted-foreground mt-3 leading-7">
                      {t(`faqs.${index}.answer`)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="bg-muted/50 border-border flex flex-col items-start gap-6 rounded-3xl border p-6 sm:p-8">
              <h2 className="text-3xl font-medium tracking-tight">
                {common("quoteTitle", { city: t("city") })}
              </h2>
              <p className="text-muted-foreground leading-7">
                {common("quoteDescription")}
              </p>
              <Link
                href="/#contact"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-auto min-h-11 rounded-full py-3 whitespace-normal",
                })}
              >
                {common("quote")}
              </Link>
            </aside>
          </div>
          <nav
            aria-label={common("otherLocations")}
            className="border-border mt-16 flex flex-col gap-5 border-t pt-10"
          >
            <h2 className="text-xl font-medium">{common("otherLocations")}</h2>
            <p className="text-muted-foreground text-sm">
              {common("coverage")}
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {siteLocations
                .filter(({ slug }) => slug !== location.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={other.href}
                      className="text-brand inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
                    >
                      {other.name}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </Container>
      </section>
    </main>
  );
}
