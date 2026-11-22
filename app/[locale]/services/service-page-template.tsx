import { ServicePageStructuredData } from "@/components/site/service-structured-data";
import { locale } from "next/root-params";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/app/i18n/routing";
import { getTranslations } from "next-intl/server";
import { siteServices, type ServiceNamespace } from "@/lib/site-services";
import { ServiceResources } from "./service-planning-content";
import { imageAsset } from "@/lib/image-assets";
import { Link } from "@/app/i18n/navigation";
import type { ReactNode } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ServicePageTemplateProps = {
  namespace: ServiceNamespace;
  title: string;
  description: string;
  image: string;
  children: ReactNode;
};

export async function ServicePageTemplate({
  namespace,
  title,
  description,
  image,
  children,
}: ServicePageTemplateProps) {
  const t = await getTranslations("ServicePages");
  const language = await locale();
  if (!hasLocale(routing.locales, language)) notFound();
  const service = siteServices.find(
    (service) => service.namespace === namespace,
  )!;
  return (
    <div className="bg-white text-neutral-950">
      <ServicePageStructuredData
        name={title}
        description={description}
        pathname={service.href}
        language={language}
        image={image}
        homeLabel={t("home")}
        servicesLabel={t("services")}
      />
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {/* Background image and fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <img
            {...imageAsset(image)}
            decoding="async"
            fetchPriority="high"
            alt=""
            sizes="100vw"
            className="absolute inset-0 size-full object-cover object-center"
          />

          {/* Fade image behind the text */}
          <div className="absolute inset-0 bg-linear-to-r from-white via-white/90 to-white/20" />

          {/* Fade image into the article below */}
          <div className="absolute inset-0 bg-linear-to-t from-white via-white/10 to-white/10" />
        </div>

        <div className="mx-auto flex min-h-105 max-w-6xl flex-col px-5 pt-10 pb-20 sm:px-8 md:min-h-125 md:pt-14 md:pb-28">
          {/* Breadcrumb */}
          <nav
            aria-label={t("breadcrumb")}
            className="flex flex-wrap items-center gap-2 text-xs text-neutral-500"
          >
            <Link
              href="/"
              className="focus-visible:outline-ring inline-flex min-h-8 items-center rounded-sm hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {t("home")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#services"
              className="focus-visible:outline-ring inline-flex min-h-8 items-center rounded-sm hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {t("services")}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-neutral-900">
              {title}
            </span>
          </nav>

          {/* Hero content */}
          <div className="my-auto max-w-xl py-14">
            <p className="text-brand/90 mb-4 text-xs font-semibold tracking-wide uppercase">
              {t("eyebrow")}
            </p>

            <h1 className="text-4xl font-semibold tracking-tight wrap-break-word text-neutral-950 sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-neutral-600 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="tel:+19059654088"
                className={cn(
                  buttonVariants(),
                  "h-12 w-full rounded-full px-6 sm:w-auto",
                )}
              >
                <Phone className="size-4" aria-hidden="true" />
                {t("call")}
              </Link>

              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 w-full rounded-full px-6 sm:w-auto",
                )}
              >
                {t("quote")}{" "}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Article content */}
      <article className="typeset typeset-service mx-auto max-w-180 px-5 pb-20 sm:px-8 md:pb-28">
        {children}
        <ServiceResources namespace={namespace} />
      </article>
    </div>
  );
}
