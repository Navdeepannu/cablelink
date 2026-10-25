import { imageAsset } from "@/lib/image-assets";
import { useTranslations } from "next-intl";
import { ProgressiveBlur } from "@/components/ui/blur";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { SectionHeader } from "../section-header";
import { Container } from "../container";

export function Showcase() {
  const t = useTranslations("Showcase");
  const images = [
    {
      src: "/assets/site/services/access-device.jpg",
      alt: t("image1"),
    },
    {
      src: "/assets/site/services/low-voltage.jpg",
      alt: t("image2"),
    },
    {
      src: "/assets/site/services/cctv.jpg",
      alt: t("image3"),
    },
    {
      src: "/assets/site/services/structured-cabling.jpg",

      alt: t("image4"),
    },
    {
      src: "/assets/site/services/network.jpg",

      alt: t("image5"),
    },
    {
      src: "/assets/site/services/device.jpg",

      alt: t("image6"),
    },
  ];
  return (
    <section
      id="our-work"
      aria-labelledby="our-work-title"
      className="overflow-hidden py-20 md:py-28"
    >
      <Container>
        <SectionHeader
          eyebrow={t("eyebrow")}
          subheading={<span id="our-work-title">{t("title")} </span>}
          description={t("description")}
        />
      </Container>

      <div className="relative w-full overflow-hidden">
        <InfiniteSlider
          speedOnHover={20}
          gap={20}
          galleryLabel={t("title")}
          pauseLabel={t("pause")}
          resumeLabel={t("resume")}
        >
          {images.map((image, index) => (
            <div key={`${image.src}-${index}`} className="shrink-0">
              <img
                {...imageAsset(image.src)}
                sizes="(min-width: 768px) 400px, 240px"
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="block h-60 w-60 rounded-xl object-cover ring-1 ring-black/5 md:h-100 md:w-100"
              />
            </div>
          ))}
        </InfiniteSlider>
        <ProgressiveBlur
          className="pointer-events-none absolute top-0 left-0 h-full w-8 md:w-20"
          direction="left"
          blurIntensity={1}
        />
        <ProgressiveBlur
          className="pointer-events-none absolute top-0 right-0 h-full w-8 md:w-20"
          direction="right"
          blurIntensity={1}
        />
      </div>
    </section>
  );
}
