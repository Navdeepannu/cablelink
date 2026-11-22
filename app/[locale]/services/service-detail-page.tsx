import { getTranslations } from "next-intl/server";
import { ServicePageTemplate } from "./service-page-template";

import { type ServiceNamespace } from "@/lib/site-services";
import { ServicePlanningContent } from "./service-planning-content";

export async function ServiceDetailPage({
  namespace,
  image,
}: {
  namespace: ServiceNamespace;
  image: string;
}) {
  const t = await getTranslations(namespace);
  const common = await getTranslations("ServicePages");
  return (
    <ServicePageTemplate
      namespace={namespace}
      title={t("title")}
      description={t("description")}
      image={image}
    >
      <section>
        <h2>{t("heading")}</h2>
        <p>{t("intro")}</p>
      </section>
      <section>
        <h2>{common("included")}</h2>
        <ul>
          {[0, 1, 2, 3].map((index) => (
            <li key={index}>{t(`included.${index}`)}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{t("installationTitle")}</h2>
        <p>{t("installationDescription")}</p>
      </section>
      <ServicePlanningContent namespace={namespace} />
      <section id="faqs" className="scroll-mt-24">
        <h2>{common("faq")}</h2>
        <h3>{t("question1")}</h3>
        <p>{t("answer1")}</p>
        <h3>{t("question2")}</h3>
        <p>{t("answer2")}</p>
        <h3>{t("question3")}</h3>
        <p>{t("answer3")}</p>
      </section>
    </ServicePageTemplate>
  );
}
