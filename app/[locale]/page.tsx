import { StructuredData } from "@/components/site/structured-data";
import { getTranslations } from "next-intl/server";
import { locale } from "next/root-params";
import { pageMetadata } from "@/app/i18n/metadata";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/app/i18n/routing";

export async function generateMetadata() {
  const language = await locale();
  if (!hasLocale(routing.locales, language)) notFound();
  return pageMetadata(language, "/", "Home");
}

import { FAQs } from "@/components/site/landing/faqs";
import ContactSection from "@/components/site/landing/contact-form";
import { HeroSection } from "@/components/site/landing/hero-section";
import { Services } from "@/components/site/landing/services";
import { Showcase } from "@/components/site/landing/showcase";
import { WhyChooseUs } from "@/components/site/landing/why-us";
import { ServiceArea } from "@/components/site/service-area";
import { QuickQuote } from "@/components/site/landing/quick-quote";

export default async function Home() {
  const t = await getTranslations("Home");
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData description={t("metaDescription")} />
      <HeroSection />
      <Services />
      <QuickQuote />
      <Showcase />
      <WhyChooseUs />
      <ServiceArea />
      <ContactSection />
      <FAQs />
    </main>
  );
}
