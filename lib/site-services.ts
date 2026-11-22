export const siteServices = [
  {
    titleKey: "structuredTitle",
    descriptionKey: "structuredDescription",
    image: "/assets/site/services/structured-cabling.jpg",
    namespace: "StructuredCabling",
    guideHref: "/blog/structured-cabling",
    relatedServices: ["/services/network-setup", "/services/fiber-optic"],
    href: "/services/structured-cabling",
  },
  {
    titleKey: "cctvTitle",
    descriptionKey: "cctvDescription",
    image: "/assets/site/services/cctv.jpg",
    namespace: "CctvInstallation",
    guideHref: "/blog/cctv-security",
    relatedServices: [
      "/services/structured-cabling",
      "/services/access-control-system",
    ],
    href: "/services/cctv-installation",
  },
  {
    titleKey: "fiberTitle",
    descriptionKey: "fiberDescription",
    image: "/assets/site/services/fiber-optic.jpg",
    namespace: "FiberOptic",
    guideHref: "/blog/fiber-optic-cabling",
    relatedServices: [
      "/services/structured-cabling",
      "/services/network-setup",
    ],
    href: "/services/fiber-optic",
  },
  {
    titleKey: "rackTitle",
    descriptionKey: "rackDescription",
    image: "/assets/site/services/network-rack.jpg",
    namespace: "NetworkSetup",
    guideHref: "/blog/network-setup",
    relatedServices: ["/services/structured-cabling", "/services/fiber-optic"],
    href: "/services/network-setup",
  },
  {
    titleKey: "accessTitle",
    descriptionKey: "accessDescription",
    image: "/assets/site/services/access-device.jpg",
    namespace: "AccessControl",
    guideHref: "/blog/low-voltage-wiring",
    relatedServices: [
      "/services/structured-cabling",
      "/services/cctv-installation",
    ],
    href: "/services/access-control-system",
  },
  {
    titleKey: "commercialTitle",
    descriptionKey: "commercialDescription",
    image: "/assets/site/services/device.jpg",
    namespace: "DeviceInstallation",
    guideHref: "/blog/network-setup",
    relatedServices: [
      "/services/structured-cabling",
      "/services/network-setup",
    ],
    href: "/services/device-installation",
  },
] as const;

export type ServiceNamespace = (typeof siteServices)[number]["namespace"];
