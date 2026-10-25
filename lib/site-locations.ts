/** Service coverage, not office addresses. Keep these slugs stable across locales. */
export const siteLocations = [
  {
    slug: "montreal",
    name: "Montréal",
    href: "/service-areas/montreal",
    navigationKey: "locationMontreal",
  },
  {
    slug: "toronto",
    name: "Toronto",
    href: "/service-areas/toronto",
    navigationKey: "locationToronto",
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    href: "/service-areas/mississauga",
    navigationKey: "locationMississauga",
  },
  {
    slug: "brampton",
    name: "Brampton",
    href: "/service-areas/brampton",
    navigationKey: "locationBrampton",
  },
] as const;

export function findLocation(slug: string) {
  return siteLocations.find((location) => location.slug === slug);
}
