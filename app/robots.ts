import type { MetadataRoute } from "next";
import { isSiteIndexable } from "@/lib/seo-policy";
import { getSiteOrigin } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return origin && isSiteIndexable()
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: new URL("/sitemap.xml", origin).href,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
