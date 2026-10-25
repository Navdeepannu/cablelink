import { useTranslations } from "next-intl";
import { imageAsset } from "@/lib/image-assets";
import { Building2, MapPin, Phone, House } from "lucide-react";

import { Container } from "./container";
import { SectionHeader } from "./section-header";
import { Separator } from "../ui/separator";

function LocationMap({
  image,
  name,
  accent,
}: {
  image: string;
  name: string;
  accent: string;
}) {
  const t = useTranslations("ServiceAreas");
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-108 sm:max-w-118 lg:max-w-122.5">
      {/* Soft ambient color behind the map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: accent }}
      />

      {/* Faded circular map */}
      <div className="relative size-full mask-[radial-gradient(ellipse_closest-side,black_45%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_closest-side,black_45%,transparent_100%)]">
        <img
          {...imageAsset(image)}
          loading="lazy"
          decoding="async"
          alt={t("mapAlt", { name })}
          sizes="(min-width:1024px) 490px, (min-width:640px) 470px, 90vw"
          className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}

function LocationInfo({
  location,
  align = "left",
}: {
  location: {
    name: string;
    province: string;
    label: string;
    image: string;
    accent: string;
    description: string;
  };
  align?: "left" | "right";
}) {
  return (
    <div
      className={
        align === "right"
          ? "flex flex-col items-start lg:items-end lg:text-right"
          : "flex flex-col items-start text-left"
      }
    >
      <div className="mb-3 flex items-center gap-2">
        <MapPin color={location.accent} className="size-3.5" />
        <span className="text-muted-foreground text-xs font-medium tracking-wide">
          {location.label}
        </span>
      </div>

      <h3 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
        {location.name}
      </h3>

      <p className="text-muted-foreground mt-1 text-xs font-normal tracking-wide uppercase">
        {location.province}
      </p>
    </div>
  );
}

function ServiceHighlights() {
  const t = useTranslations("ServiceAreas");
  const items = [
    {
      icon: MapPin,
      title: t("regions"),
      description: t("regionsDescription"),
    },
    {
      icon: House,
      title: t("residential"),
      description: t("residentialDescription"),
    },
    {
      icon: Building2,
      title: t("commercial"),
      description: t("commercialDescription"),
    },
    {
      icon: Phone,
      title: t("connect"),
      description: t("connectDescription"),
    },
  ];

  return (
    <div className="mt-16 grid grid-cols-1 gap-y-6 min-[375px]:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-y-0">
      {items.map(({ icon: Icon, title, description }, index) => (
        <div
          key={title}
          className="relative flex min-w-0 items-center justify-start py-3 sm:justify-center sm:px-4 lg:px-6"
        >
          {/* Centered icon and text */}
          <div className="flex min-w-0 items-center gap-3">
            <div className="border-border/60 bg-muted/30 flex size-11 shrink-0 items-center justify-center rounded-full border">
              <Icon
                aria-hidden="true"
                className="text-foreground size-4.75"
                strokeWidth={1.5}
              />
            </div>

            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium">{title}</p>

              <p className="text-muted-foreground mt-0.5 text-xs leading-5">
                {description}
              </p>
            </div>
          </div>

          {/* Vertical dividers between columns */}
          {index < items.length - 1 && (
            <Separator
              orientation="vertical"
              className="bg-border/70 absolute top-1/2 right-0 hidden h-10! -translate-y-1/2 lg:block"
            />
          )}

          {/* Divider between first and second column on tablet */}
          {index === 0 && (
            <Separator
              orientation="vertical"
              className="bg-border/70 absolute top-1/2 right-0 hidden h-10! -translate-y-1/2 sm:block lg:hidden"
            />
          )}

          {/* Divider between third and fourth column on tablet */}
          {index === 2 && (
            <Separator
              orientation="vertical"
              className="bg-border/70 absolute top-1/2 right-0 hidden h-10! -translate-y-1/2 sm:block lg:hidden"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function ServiceArea() {
  const t = useTranslations("ServiceAreas");
  const cities = useTranslations("Locations");
  const locations = [
    {
      name: t("montreal"),
      province: t("quebec"),
      label: t("primary"),
      image: "/assets/location/montreal-two.png",
      accent: "#2563eb",
      description: t("montrealDescription"),
    },
    {
      name: t("toronto"),
      province: t("ontario"),
      label: t("also"),
      image: "/assets/location/gta-two.png",
      accent: "#0f766e",
      description: t("torontoDescription"),
    },
  ] as const;
  return (
    <section
      id="service-areas"
      aria-label={t("eyebrow")}
      className="scroll-mt-24 overflow-hidden py-20 md:py-28"
    >
      <Container>
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div>
            <SectionHeader
              eyebrow={t("eyebrow")}
              subheading={t("title")}
              description={t("description")}
              cta={t("quote")}
            />
          </div>
        </div>

        {/* Maps and locations */}
        <div className="relative">
          <div className="relative grid items-center gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
            {/* Montréal */}
            <div className="min-w-0">
              <div className="lg:pr-8">
                <LocationMap
                  image={locations[0].image}
                  name={locations[0].name}
                  accent={locations[0].accent}
                />
              </div>

              <div className="mt-8 lg:mt-9">
                <LocationInfo location={locations[0]} />
              </div>
            </div>

            {/* Toronto */}
            <div className="min-w-0">
              <div className="lg:pl-8">
                <LocationMap
                  image={locations[1].image}
                  name={locations[1].name}
                  accent={locations[1].accent}
                />
              </div>

              <div className="mt-8 lg:mt-9">
                <LocationInfo location={locations[1]} align="right" />
              </div>
            </div>
          </div>
        </div>

        <ServiceHighlights />
      </Container>
    </section>
  );
}

export default ServiceArea;
