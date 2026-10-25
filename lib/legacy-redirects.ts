/** Equivalent live service URLs whose slugs changed in this rebuild. */
export const legacyServiceRedirects = [
  {
    source: "/services/fiber-optic-installation",
    destination: "/services/fiber-optic",
  },
  {
    source: "/services/low-voltage",
    destination: "/services/access-control-system",
  },
] as const;
