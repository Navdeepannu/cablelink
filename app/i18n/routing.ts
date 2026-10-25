import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  // Emit hreflang only from metadata using the explicitly configured production origin.
  alternateLinks: false,
});
