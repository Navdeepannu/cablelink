import { NextResponse, type NextRequest } from "next/server";
import { getSiteOrigin } from "./lib/site-config";
import { canonicalRequestUrl } from "./lib/seo-policy";
import createMiddleware from "next-intl/middleware";

import { routing } from "./app/i18n/routing";

const localize = createMiddleware(routing);
export default function proxy(request: NextRequest) {
  const destination = canonicalRequestUrl(
    request.url,
    request.headers.get("x-forwarded-proto"),
    getSiteOrigin(),
  );
  if (destination) return NextResponse.redirect(destination, 308);
  return localize(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
