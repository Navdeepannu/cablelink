import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { Container } from "../container";
import { SectionHeader } from "../section-header";

const questions = [
  "properties",
  "projects",
  "existing",
  "details",
  "quote",
  "areas",
] as const;

export function FAQs() {
  const t = useTranslations("FAQs");

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="scroll-mt-24 py-20 md:py-28"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow={t("eyebrow")}
              subheading={<span id="faqs-heading">{t("title")}</span>}
              layout="stacked"
              className="mb-5 md:mb-5"
            />
            <p className="text-muted-foreground max-w-sm text-base leading-relaxed sm:text-lg">
              {t("description")}
            </p>
          </div>

          <div className="min-w-0 divide-y border-y">
            {questions.map((question) => (
              <details key={question} className="group">
                <summary className="focus-visible:outline-ring flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-base font-medium tracking-tight focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{t(`${question}.question`)}</span>
                  <Plus
                    aria-hidden="true"
                    className="text-muted-foreground mt-0.5 size-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="text-muted-foreground max-w-2xl pr-8 pb-6 text-sm leading-7 sm:text-base">
                  {t(`${question}.answer`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
