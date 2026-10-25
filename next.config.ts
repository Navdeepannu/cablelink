import type { NextConfig } from "next";
import { getSiteOrigin } from "./lib/site-config";
import { legacyServiceRedirects } from "./lib/legacy-redirects";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async redirects() {
    const origin = getSiteOrigin();
    const host = origin?.hostname.replace(/^www\./, "");
    const hostname = host?.replaceAll(".", "\\.");
    return [
      ...(origin && hostname && origin.protocol === "https:"
        ? [
            {
              source: "/:path*",
              has: [
                {
                  type: "host" as const,
                  value: origin.hostname.startsWith("www.")
                    ? hostname
                    : `www\\.${hostname}`,
                },
              ],
              destination: `${origin.origin}/:path*`,
              permanent: true,
            },
            {
              source: "/:path*",
              has: [
                { type: "host" as const, value: `(?:www\\.)?${hostname}` },
                {
                  type: "header" as const,
                  key: "x-forwarded-proto",
                  value: "http",
                },
              ],
              destination: `${origin.origin}/:path*`,
              permanent: true,
            },
          ]
        : []),
      {
        source: "/social-preview",
        destination: "/assets/seo/og-en.png",
        permanent: true,
      },
      ...legacyServiceRedirects.flatMap(({ source, destination }) => [
        { source, destination, permanent: true },
        { source: `/en${source}`, destination, permanent: true },
        {
          source: `/fr${source}`,
          destination: `/fr${destination}`,
          permanent: true,
        },
      ]),
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    const origin = getSiteOrigin();
    return [
      ...(origin?.protocol === "https:"
        ? [
            {
              source: "/:path*",
              has: [
                {
                  type: "host" as const,
                  value: origin.hostname.replaceAll(".", "\\."),
                },
              ],
              headers: [
                { key: "Strict-Transport-Security", value: "max-age=31536000" },
              ],
            },
          ]
        : []),
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./app/i18n/request.ts");

export default withNextIntl(nextConfig);
