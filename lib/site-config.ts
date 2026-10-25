/** Only confirmed public business details belong here. No office address is assumed. */
export const business = {
  name: "CableLink Solutions",
  telephone: "+19059654088",
  email: "info@cablelinksolutions.ca",
  areas: ["Montréal, Québec", "Toronto and the Greater Toronto Area, Ontario"],
} as const;

export function getSiteOrigin(
  value = process.env.NEXT_PUBLIC_SITE_URL,
): URL | undefined {
  if (!value?.trim()) return undefined;
  const url = new URL(value);
  if (
    (url.protocol !== "https:" &&
      !(
        url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
      )) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an HTTPS origin (HTTP is allowed only for local development) without a path, credentials, query, or fragment.",
    );
  }
  return url;
}
