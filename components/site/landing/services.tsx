import { siteServices } from "@/lib/site-services";
import { useTranslations } from "next-intl";
import { imageAsset } from "@/lib/image-assets";
import { Link } from "@/app/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../container";
import { SectionHeader } from "../section-header";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Service = {
  title: string;
  description: string;
  image: string;
  href: string;
};

function ServiceCard({ service }: { service: Service }) {
  const t = useTranslations("Services");
  return (
    <Card className="group bg-muted/20 focus-within:ring-ring focus-within:ring-offset-background h-full gap-0 overflow-hidden rounded-3xl py-0 shadow-sm transition-shadow duration-200 focus-within:ring-1 focus-within:ring-offset-2">
      <Link
        href={service.href}
        className="flex h-full flex-col rounded-3xl outline-none"
      >
        {/* Image */}
        <div className="p-1">
          <div className="bg-background ring-foreground/5 overflow-hidden rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] ring-1">
            <img
              {...imageAsset(service.image)}
              loading="lazy"
              decoding="async"
              alt=""
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
        </div>

        {/* Title & Description */}
        <CardHeader className="gap-2 px-5 pt-4 pb-0">
          <CardTitle className="text-lg leading-snug font-semibold tracking-tight">
            {service.title}
          </CardTitle>

          <CardDescription className="text-muted-foreground text-sm leading-6">
            {service.description}
          </CardDescription>
        </CardHeader>

        {/* Action */}
        <CardFooter className="mt-auto flex justify-end border-0 bg-transparent px-5 pt-5 pb-5">
          <span className="text-foreground inline-flex items-center gap-1.5 text-sm font-medium">
            {t("learnMore")}{" "}
            <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out" />
          </span>
        </CardFooter>
      </Link>
    </Card>
  );
}

export function Services() {
  const t = useTranslations("Services");
  const services = siteServices.map((service) => ({
    ...service,
    title: t(service.titleKey),
    description: t(service.descriptionKey),
  }));
  return (
    <section id="services" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow={t("eyebrow")}
          subheading={t("title")}
          description={t("description")}
        />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
