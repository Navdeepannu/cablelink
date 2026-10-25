import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/app/i18n/navigation";
import { Building2, ChevronRight, Phone } from "lucide-react";

import { Container } from "../container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PHONE_NUMBER = "+19059654088";
const PHONE_DISPLAY = "+1 (905) 965-4088";

export function HeroSection() {
  const t = useTranslations("Hero");
  return (
    <section aria-labelledby="hero-heading" className="pt-21 pb-20 md:pb-28">
      <Container>
        <div className="relative isolate min-h-190 overflow-hidden rounded-[24px] bg-[#78b9f3] sm:min-h-195 sm:rounded-[28px] lg:min-h-212.5 lg:rounded-[32px]">
          {/* Background image */}
          <Image
            src="/assets/site/hero-background.png"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 1600px) 1536px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            className="pointer-events-none object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/20"
          />

          {/* Hero content */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-16 pb-24 text-center text-white sm:px-8 sm:pt-20 lg:pt-24">
            {/* Service locations */}
            <div className="relative mx-auto w-fit max-w-full bg-white/25 p-2">
              <span
                aria-hidden="true"
                className="absolute top-1 left-1 size-0.75 rounded-full bg-neutral-200"
              />
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 size-0.75 rounded-full bg-neutral-200"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-1 size-0.75 rounded-full bg-neutral-200"
              />
              <span
                aria-hidden="true"
                className="absolute right-1 bottom-1 size-0.75 rounded-full bg-neutral-200"
              />

              <div className="relative flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full bg-white px-3 py-1 text-neutral-950 shadow-sm">
                <span className="text-xs font-medium whitespace-nowrap sm:text-sm">
                  {t("montreal")}
                </span>

                <span aria-hidden="true" className="h-3 w-px bg-neutral-200" />

                <span className="text-xs whitespace-nowrap text-neutral-500 sm:text-sm">
                  {t("toronto")}
                </span>
              </div>
            </div>

            {/* Heading and description */}
            <div className="mx-auto mt-8 w-full md:mt-10">
              <h1
                id="hero-heading"
                className="mx-auto max-w-250 text-4xl leading-[1.06] font-medium tracking-tight text-balance wrap-anywhere hyphens-auto sm:text-5xl md:text-6xl lg:text-[clamp(3.75rem,5vw,4.75rem)]"
              >
                {t("title")}
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-balance text-white/95 sm:text-lg md:text-xl">
                {t("description")}
              </p>

              {/* CTAs */}
              <div className="mx-auto mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-12 w-full rounded-full px-6 sm:w-auto",
                  )}
                >
                  {t("quote")}{" "}
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </Link>

                <Link
                  href={`tel:${PHONE_NUMBER}`}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-12 w-full rounded-full bg-white px-6 text-black hover:bg-white/90 sm:w-auto",
                  )}
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0" />
                  {PHONE_DISPLAY}
                </Link>
              </div>

              <div
                aria-label={t("aboutLabel")}
                className="mx-auto mt-9 flex w-fit max-w-full items-center justify-center gap-3 border-t border-white/30 pt-6 sm:mt-10 sm:gap-7 sm:pt-7"
              >
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <Building2
                    aria-hidden="true"
                    className="size-5 shrink-0 text-white/90 sm:size-6"
                    strokeWidth={1.6}
                  />

                  <span className="text-left text-xs leading-snug font-medium text-white sm:text-sm">
                    <span className="block whitespace-nowrap">
                      {t("residential")}
                    </span>
                    <span className="block">{t("commercial")} </span>
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="h-9 w-px shrink-0 bg-white/30"
                />

                {/* Experience */}
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <span className="text-2xl leading-none font-semibold tracking-tight text-white sm:text-3xl">
                    5+
                  </span>

                  <span className="text-left text-xs leading-snug font-medium text-white sm:text-sm">
                    <span className="block whitespace-nowrap">
                      {t("years")}
                    </span>
                    <span className="block">{t("experience")} </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
