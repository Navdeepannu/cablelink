import { useTranslations } from "next-intl";
import {
  Cable,
  MessagesSquare,
  Settings2,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/site/container";

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const Icon = benefit.icon;

  return (
    <article className="group border-border/70 hover:bg-muted/50 flex h-full min-w-0 flex-col rounded-2xl border bg-[#fafafa] p-6 transition-colors duration-200 md:p-7">
      <div className="border-border bg-background mb-9 flex size-11 shrink-0 items-center justify-center rounded-xl border md:mb-10">
        <Icon
          aria-hidden="true"
          className="text-foreground size-5"
          strokeWidth={1.75}
        />
      </div>

      <div className="mt-auto">
        <h3 className="text-foreground text-lg font-semibold tracking-tight">
          {benefit.title}
        </h3>

        <p className="text-preety text-muted-foreground mt-2 text-sm leading-6">
          {benefit.description}
        </p>
      </div>
    </article>
  );
}

export function WhyChooseUs() {
  const t = useTranslations("WhyChooseUs");
  const benefits: Benefit[] = [
    {
      title: t("cleanTitle"),
      description: t("cleanDescription"),
      icon: Cable,
    },
    {
      title: t("spaceTitle"),
      description: t("spaceDescription"),
      icon: Settings2,
    },
    {
      title: t("communicationTitle"),
      description: t("communicationDescription"),
      icon: MessagesSquare,
    },
  ];
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      className="scroll-mt-24 py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Section heading */}
          <div className="min-w-0 pb-6 md:col-span-2 lg:col-span-1 lg:pr-6 lg:pb-0">
            <p className="text-primary mb-5 text-xs font-medium tracking-wider uppercase">
              {t("eyebrow")}
            </p>

            <h2
              id="why-choose-us-title"
              className="max-w-[16ch] text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl"
            >
              {t("title")}
            </h2>
          </div>

          {/* Three benefits */}
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </Container>
    </section>
  );
}
