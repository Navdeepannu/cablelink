import { getSiteOrigin } from "./site-config.ts";

/** Index only an explicitly enabled production deployment, never a Vercel preview. */
export function isSiteIndexable(
  env: Record<string, string | undefined> = process.env,
) {
  return Boolean(
    getSiteOrigin(env.NEXT_PUBLIC_SITE_URL) &&
    env.NODE_ENV === "production" &&
    env.SITE_INDEXING_ENABLED === "true" &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === "production"),
  );
}

/** Redirect only the configured public hostname and its www/apex counterpart. */
export function canonicalRequestUrl(
  requestUrl: string,
  forwardedProto: string | null,
  origin: URL | undefined,
) {
  if (!origin) return undefined;
  const requested = new URL(requestUrl);
  const aliases = new Set([
    origin.hostname,
    origin.hostname.startsWith("www.")
      ? origin.hostname.slice(4)
      : `www.${origin.hostname}`,
  ]);
  if (!aliases.has(requested.hostname)) return undefined;
  const protocol =
    forwardedProto?.split(",")[0]?.trim() ||
    requested.protocol.replace(":", "");
  if (protocol === "https" && requested.host === origin.host) return undefined;
  const target = new URL(requested.pathname + requested.search, origin);
  return target;
}
