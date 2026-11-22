import { getTranslations } from "next-intl/server";
import { locale } from "next/root-params";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/app/i18n/routing";
import { pageMetadata } from "@/app/i18n/metadata";
import { ServicePlanningContent } from "../service-planning-content";
import { ServicePageTemplate } from "../service-page-template";

export async function generateMetadata() {
  const language = await locale();
  if (!hasLocale(routing.locales, language)) notFound();
  return pageMetadata(
    language,
    "/services/structured-cabling",
    "StructuredCabling",
  );
}

export default async function StructuredCablingPage() {
  const t = await getTranslations("StructuredCabling");
  return (
    <ServicePageTemplate
      namespace="StructuredCabling"
      title={t("title")}
      description={t("description")}
      image="/assets/site/services/structured-cabling.jpg"
    >
      <section>
        <h2>{t("reliableTitle")} </h2>

        <p>{t("reliableIntro")} </p>

        <p>{t("reliableDescription")} </p>
      </section>

      <section>
        <h2>{t("includedTitle")} </h2>

        <p>{t("includedDescription")} </p>

        <ul>
          <li>
            <strong>{t("cabling")}</strong> {t("cablingDetail")}
          </li>
          <li>
            <strong>{t("routing")} </strong> {t("routingDetail")}
          </li>
          <li>
            <strong>{t("panels")} </strong> {t("panelsDetail")}
          </li>
          <li>
            <strong>{t("testing")} </strong> {t("testingDetail")}
          </li>
        </ul>
      </section>

      <section>
        <h2>{t("installationTitle")}</h2>

        <p>{t("installationIntro")} </p>

        <p>{t("installationDescription")} </p>
      </section>

      <ServicePlanningContent namespace="StructuredCabling" />
      <section id="faqs" className="scroll-mt-24">
        <h2>{t("faqTitle")} </h2>

        <h3>{t("catQuestion")} </h3>

        <p>{t("catAnswer")} </p>

        <h3>{t("upgradeQuestion")} </h3>

        <p>{t("upgradeAnswer")} </p>
        <h3>{t("question3")}</h3>
        <p>{t("answer3")}</p>
      </section>
    </ServicePageTemplate>
  );
}
