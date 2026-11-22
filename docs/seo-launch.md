> Current scope: see [Montréal-only cleanup](montreal-only-cleanup.md). Its route retirement, French guide and policy changes supersede historical migration details below.

# SEO deployment handoff — October 25, 2026

Production origin: **https://www.cablelinksolutions.ca**. The site is prepared locally; it has not been deployed or submitted to Google during this work.

## Implemented

- `app/sitemap.ts` generates `/sitemap.xml` with 38 actual content URLs and only available language equivalents. Canonical English URLs are unprefixed; `/en` aliases redirect permanently. French URLs use `/fr`. English-only legacy guides do not advertise nonexistent French articles.
- `app/robots.ts` generates `/robots.txt`: production allows content, excludes `/api/`, and advertises the HTTPS sitemap. Development and preview environments disallow crawling. Public content has explicit index/follow tags only on an enabled production build; 404s and APIs stay noindex.
- `app/i18n/metadata.ts` and the localized route metadata provide unique titles/descriptions, canonical URLs, hreflang/x-default, Open Graph, Twitter large-image cards, and localized image alternatives. A duplicate French Montréal/homepage title was corrected.
- `public/assets/seo/og-en.png` and `og-fr.png` are local 1200×630 PNG social cards using the existing CableLink mark and brand colors. Regenerate with `pnpm run seo:images`. `/social-preview` redirects to the new English image, preserving the old shared endpoint.
- `next.config.ts`, `proxy.ts`, and `lib/seo-policy.ts` enforce the configured HTTPS/www origin, retain query parameters, and add host-scoped HSTS without forcing local/preview hosts onto the production domain. Your hosting provider still must provision the certificate and forward trustworthy protocol headers.
- Permanent mappings preserve the old fiber-optic-installation and low-voltage service URLs in both languages. The unprefixed English change is covered by permanent `/en` redirects. No unrelated old URL was redirected to the homepage.
- `app/llms.txt/route.ts` provides a plain-text `/llms.txt` resource with business context, services, locations, guides, and contact/policy links. This is the useful public endpoint, rather than a React `llms.tsx` page. It complements the site; it is not a ranking guarantee or an access-control policy.
- Organization/Service JSON-LD uses verified coverage/contact details. Preserved articles have BlogPosting data using their original publication dates and images. No addresses, reviews, ratings, or performance claims were invented.

## Historical migration record (superseded for geography and policies)

The live sitemap was inspected before migration. All 36 URLs from that sitemap are retained or permanently redirected to an equivalent. The two newer Montréal language pages bring the total content inventory to 38.

`lib/legacy-url-inventory.json` records the source sitemap inventory. `lib/migrated-pages.json` and `lib/migrated-content/` retain local snapshots of these 18 pages:

- English/French guides index and projects pages.
- English/French Privacy, Terms, and Accessibility pages.
- English/French Brampton service page.
- Six published English planning articles (their French versions were not published). Switching these articles to French opens the French guides index.

The main content was sanitized into local markup: executable scripts, forms, event handlers, old layout classes, and unusable controls were removed. Text, headings, links, images, existing draft/owner-review notices, policy content, and article dates were preserved. Old service links were mapped to current equivalents, and contact anchors were corrected to point to the homepage. Ten source images were preserved locally, optimized for the new pages, and their old public media paths retained. No runtime dependency on the old hosting or CMS remains for these pages.

Review maintained content directly in the JSON snapshots; the shared renderer is `components/site/migrated-page.tsx`. The published policy content was migrated as supplied, not rewritten or legally re-approved. The business owner should reconcile it with the eventual live email/WhatsApp processing before enabling those integrations.

## Production configuration

Set these variables in the deployment dashboard before building, not only in a local `.env`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://www.cablelinksolutions.ca
SITE_INDEXING_ENABLED=true
GOOGLE_SITE_VERIFICATION=
```

`GOOGLE_SITE_VERIFICATION` stays empty until Google supplies the actual HTML-tag token. Never paste a dummy token. `SITE_INDEXING_ENABLED=true` only permits indexing with `NODE_ENV=production`; Vercel preview/development deployments are always noindex. Other staging hosts must explicitly set `SITE_INDEXING_ENABLED=false`. SEO settings are evaluated while prerendering, so rebuild after changing them.

Confirm that the hosting dashboard attaches **both** `www.cablelinksolutions.ca` and `cablelinksolutions.ca`, provisions valid TLS certificates, and redirects HTTP at the edge. HSTS is scoped to the canonical host; no includeSubDomains/preload commitment was added. Proxy trust and certificates must be verified on the actual host after deployment.

Quote/email/WhatsApp secrets and disabled-delivery behavior were not changed. No forms were submitted during SEO validation.

## Search Console — requires account access and verification

Verification is **not complete**. The browser opened the public Search Console sign-in page, no verification meta tag was found in the live homepage, and the public DNS lookup did not reveal a Google verification TXT record. Those checks cannot prove the status of a private Search Console property verified by another method.

1. Sign in at [Google Search Console](https://search.google.com/search-console).
2. Prefer a **Domain** property for `cablelinksolutions.ca`. Google supplies a TXT record; add that exact record through your DNS provider without removing unrelated DNS records. Return to Google and verify.
3. Alternatively, use a URL-prefix property for `https://www.cablelinksolutions.ca/`, copy Google's HTML-tag token into `GOOGLE_SITE_VERIFICATION`, rebuild/deploy, and click Verify in Google. The code already emits the matching tag when configured. A token placed only on localhost cannot verify the production site.
4. Submit `https://www.cablelinksolutions.ca/sitemap.xml`. Inspect the homepage, a service page, a city page, and a migrated article with URL Inspection. Confirm Google's selected canonical and inspect page indexing results.

No Google account was created or connected, no DNS record was edited, and no claim of successful ownership verification is made.

## Verification performed

- `QUOTE_EMAIL_ENABLED=false pnpm run build`: production build passed with the configured HTTPS origin.
- `pnpm exec next typegen` and `pnpm exec tsc --noEmit`: passed.
- `pnpm run i18n:check`: 369 matching nonempty English/French keys and ICU placeholders.
- `pnpm test`: 15 tests passed, covering mocked quote tests, origin/HTTPS policy tests, preview-indexing policy tests, and preserved-content safety checks. No external delivery request.
- `pnpm run seo:check` (also available as `pnpm run routes:check`): full production crawl of all 38 pages; 929 internal links/anchors and 21 image URLs passed; unique titles/descriptions, index policy, canonical/language tags, OG/Twitter images, internal links/anchors, images, live-URL migration coverage, 404/API noindex, HTTPS/www behavior, and HSTS.
- Browser checks: 18 migrated pages × 320/768/1440px = 54 combinations; no horizontal overflow and one H1 each. Original publication content, language navigation, and social-card appearance inspected. Shared public pages were also checked during the preceding audits.
- ESLint: no errors; eight existing unused-variable warnings outside the SEO implementation remain (not-found, service-area, and infinite-slider). Targeted SEO-file lint is clean.
- `git diff --check`: passed.

This is technical deployment preparation, not proof of Google indexing, ranking, real-world Core Web Vitals, live certificate behavior, or private Search Console verification. After deployment, re-run the crawler with `AUDIT_BASE_URL=https://www.cablelinksolutions.ca`, then verify the real host's HTTP/apex redirects and the Search Console results.

## Sources

- [Google: URL-change migration](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) — preserve equivalents and use redirects when paths change.
- [Google: ownership verification](https://support.google.com/webmasters/answer/9008080) — the real token/account/DNS step is required.
- [Google: AI search features](https://developers.google.com/search/docs/appearance/ai-features) — ordinary SEO requirements still apply; no special AI file guarantees inclusion.
- [llms.txt proposal](https://llmstxt.org/) — optional machine-readable site context.
