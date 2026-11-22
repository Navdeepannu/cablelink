/** Current advertised coverage. This is a service area, not an office address. */
export const siteLocations = [
  {
    slug: "montreal",
    name: "Montréal",
    href: "/service-areas/montreal",
    navigationKey: "locationMontreal",
  },
] as const;
export function findLocation(slug: string) {
  return siteLocations.find((location) => location.slug === slug);
}
