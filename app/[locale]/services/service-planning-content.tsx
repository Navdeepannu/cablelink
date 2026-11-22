import { getTranslations } from "next-intl/server";
import { Link } from "@/app/i18n/navigation";
import { siteServices, type ServiceNamespace } from "@/lib/site-services";

export async function ServicePlanningContent({
  namespace,
}: {
  namespace: ServiceNamespace;
}) {
  const t = await getTranslations(namespace);
  return (
    <>
      <section>
        <h2>{t("planningTitle")}</h2>
        <p>{t("planningIntro")}</p>
        <p>{t("planningDetail")}</p>
      </section>
      <section>
        <h2>{t("preparationTitle")}</h2>
        <ul>
          {[0, 1, 2, 3].map((index) => (
            <li key={index}>{t(`preparation.${index}`)}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export async function ServiceResources({
  namespace,
}: {
  namespace: ServiceNamespace;
}) {
  const service = siteServices.find(
    (service) => service.namespace === namespace,
  )!;
  const t = await getTranslations(namespace);
  const common = await getTranslations("ServicePages");
  const labels = await getTranslations("Services");
  const related = siteServices.filter((candidate) =>
    service.relatedServices.some((href) => href === candidate.href),
  );
  return (
    <>
      <section>
        <h2>{common("guideHeading")}</h2>
        <p>
          <Link href={service.guideHref}>{t("guideTitle")}</Link>
        </p>
      </section>
      <section aria-labelledby="related-services-heading">
        <h2 id="related-services-heading">{common("relatedTitle")}</h2>
        <ul>
          {related.map((candidate) => (
            <li key={candidate.href}>
              <Link href={candidate.href}>{labels(candidate.titleKey)}</Link>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/service-areas/montreal">{common("coverageLink")}</Link>
        </p>
      </section>
      <section>
        <h2>{common("nextTitle")}</h2>
        <p>{common("nextDescription")}</p>
        <p>
          <Link href="/#contact">{common("quote")}</Link>
        </p>
      </section>
    </>
  );
}
