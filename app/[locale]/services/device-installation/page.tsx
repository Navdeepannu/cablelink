import { locale } from "next/root-params";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/app/i18n/routing";
import { pageMetadata } from "@/app/i18n/metadata";
import { ServiceDetailPage } from "../service-detail-page";

export async function generateMetadata() {
  const language = await locale();
  if (!hasLocale(routing.locales, language)) notFound();
  return pageMetadata(
    language,
    "/services/device-installation",
    "DeviceInstallation",
  );
}

export default function Page() {
  return (
    <ServiceDetailPage
      namespace="DeviceInstallation"
      image="/assets/site/services/device.jpg"
    />
  );
}
