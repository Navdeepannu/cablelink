import { getSiteOrigin, business } from "@/lib/site-config";
import { siteServices } from "@/lib/site-services";
import { siteLocations } from "@/lib/site-locations";
import { migratedContent } from "@/lib/migrated-content";
import en from "@/app/messages/en.json";

export function GET() {
  const origin = getSiteOrigin();
  const url = (path: string) => (origin ? new URL(path, origin).href : path);
  const services = siteServices.map(
    (service) =>
      `- [${en.Services[service.titleKey]}](${url(service.href)}): ${en.Services[service.descriptionKey]}`,
  );
  const locations = siteLocations.map(
    (location) => `- [${location.name}](${url(location.href)})`,
  );
  const guides = migratedContent
    .filter((page) => page.locale === "en" && page.path.startsWith("/blog/"))
    .map(
      (page) => `- [${page.heading}](${url(page.path)}): ${page.description}`,
    );
  const text = [
    `# ${business.name}`,
    "",
    "> Network cabling, fiber optics, security cameras, access control, network racks, and connected equipment installation. Based in Montréal, Québec; also serving Toronto and the Greater Toronto Area, including Mississauga and Brampton.",
    "",
    "## Website",
    `- [English homepage](${url("/")})`,
    `- [Accueil en français](${url("/fr")})`,
    `- [Contact and quote requests](${url("/#contact")})`,
    `- [Projects](${url("/projects")})`,
    "",
    "## Services",
    ...services,
    "",
    "## Locations",
    ...locations,
    "",
    "## Planning guides",
    ...guides,
    "",
    "## Business contact",
    `- Phone: ${business.telephone}`,
    `- Email: ${business.email}`,
    "",
    "## Policies",
    `- [Privacy](${url("/privacy")})`,
    `- [Terms](${url("/terms")})`,
    `- [Accessibility](${url("/accessibility")})`,
    "",
    "## Language availability",
    "Service and location pages are available in English and French. The migrated planning articles are currently available in English. Service areas describe coverage, not office addresses.",
    "",
  ].join("\n");
  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
