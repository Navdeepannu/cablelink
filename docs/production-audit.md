# CableLink Solutions production audit

Audit date: October 23, 2026. Scope: the homepage and six service routes in English and French (14 public pages), shared navigation/footer, quote submission, metadata, images, and error pages. Existing visual direction, public contact information, Montréal-first/Toronto-GTA coverage, and concurrent working-tree changes were preserved. No deployment, provider connection, or real email request was performed.

## A. Issues found

- The screenshot points to `next-themes` inserting an initialization script when the localized root layout mounts during client navigation. That provider also allowed system appearance to affect a site that must always be light. A dynamic theme provider is unnecessary here.
- French homepage content and the submit button overflowed at 320px. Long headings, selected options, breadcrumbs, and the narrow service-area grid needed wrapping. Service-page content needed clearance below the fixed header.
- Mobile navigation lacked complete modal focus/background handling. The moving project gallery had duplicate accessible content, no pause control, and no reduced-motion fallback. Forms needed stronger localized validation, accessible error associations, and reliable status focus.
- Domain-dependent metadata assumed a final domain. Sitemap/robots, branded icons, structured data, and localized unknown-route behavior were incomplete. Unmatched French URLs used the default English 404.
- Quote handling needed an explicit disabled state, strict server validation, duplicate/abuse guards, and proof of provider acceptance before success. Configuration and tests were insufficient for a production handoff.
- Several below-the-fold images were multi-megabyte originals. The gallery duplicated the input list as well as its animation track. All dictionary content and an unused font were unnecessarily included in the shared implementation.

## B. Changes implemented

### Runtime, translations, and navigation

- `app/[locale]/layout.tsx`, `app/globals.css`, `package.json`, `pnpm-lock.yaml`: removed the unused theme provider and `next-themes`; fixed the document to light appearance. The injected theme script is removed, resolving the screenshot's source rather than suppressing its warning. Scoped client messages to the three client-used namespaces and removed the unused mono font.
- `components/site/landing/navbar.tsx`: mobile dialog semantics, initial focus, focus wrapping, background inertness, scroll lock, nested-popup Escape handling, and focus restoration. Existing hover service dropdown, localized routes, and popup stacking remain intact.
- `app/[locale]/not-found.tsx`, `app/[locale]/[...rest]/page.tsx`: localized fallback content and home link for unknown public URLs. With partial rendering, a plain HTTP 404 can contain a minimal resume shell; the translated page was separately verified in the browser.
- `app/messages/en.json`, `app/messages/fr.json`: corresponding localized validation, status, gallery controls, skip link, fallback-page, and metadata messages. Same-page language changes retain query/hash. Public routes remain unprefixed English and `/fr` French, with `/en` aliases redirecting.

### Responsive design and accessibility

- `components/site/landing/hero-section.tsx`: narrow-screen text/badge wrapping and a contrast overlay. Its existing homepage hero `next/image` component, source, fill, priority, and sizes were retained.
- `components/site/landing/contact-form.tsx`: 44px minimum controls, wrapping French selections and submit text, localized native/server validation, associated error messages, focused status summary, pending/disabled state, preserved values after errors, and reset only on confirmed success.
- `components/site/section-header.tsx`, `components/site/service-area.tsx`, `app/[locale]/services/service-page-template.tsx`, `app/[locale]/services/layout.tsx`: corrected empty heading columns, small-screen grids, wrapping breadcrumbs, semantic CTA links, and fixed-header spacing.
- `components/ui/infinite-slider.tsx`, `components/site/landing/showcase.tsx`: pause/resume, reduced-motion static scrolling, hidden/inert duplicate track, fewer duplicate images, and animation cleanup. Reduced-motion behavior was reviewed in source; OS-level preference emulation was unavailable.
- `app/globals.css`: stronger muted text, input border, and focus tokens. Added translated skip links and focusable main targets. Decorative service-card photos use empty alt text; other image alternatives remain descriptive.

### SEO, branding, and assets

- `lib/site-config.ts`, `app/i18n/metadata.ts`, `app/i18n/routing.ts`, `app/sitemap.ts`, `app/robots.ts`: validated environment-based origin with no invented fallback; distinct translated metadata and Twitter cards; configured canonical/hreflang policy; noindex/robots disallow and an empty sitemap until an origin is set. Proxy-generated host-based alternate links are disabled to avoid conflicts with configured metadata.
- `components/site/structured-data.tsx`: Organization and Service JSON-LD using existing verified contact/coverage/service information; no invented office address, opening hours, reviews, or guarantees. Domain-dependent URL fields are omitted until configured.
- `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`: existing CableLink logo mark in SVG, 32px ICO, and 180px Apple icon, with file-based App Router discovery.
- `scripts/optimize-images.mjs`, `lib/image-assets.ts`, `lib/image-assets.json`, `public/assets/optimized/`: responsive WebP variants, native image dimensions/srcset/sizes, lazy below-fold loading, and appropriate decoding/priority. Eleven source images total 25,400,431 bytes; their largest generated variants total 2,346,960 bytes (90.8% smaller). This compares asset bytes, not measured page transfer or Core Web Vitals. Originals remain available. No new dependency was added.

### Contact delivery

- `lib/quote-options.ts`, `lib/quote-request.ts`, `app/[locale]/actions/submit-quote-request.ts`: shared stable values/types, trimmed and bounded server input, strict enums/locale/email validation, honeypot rejection, gated provider configuration, concurrent duplicate prevention, and per-email limits of three attempts per ten minutes per process. Failure and missing receipt never produce success. Credentials stay on the server.
- `lib/emails/quote-request.ts`: customer text escapes HTML; plain-text email remains available. Removed the assumed website domain from the staff notification footer. Staff notification language remains English; no customer confirmation is sent.
- `.env.example`, `tests/quote-request.test.ts`, `tests/site-config.test.ts`, `scripts/check-routes.mjs`: documented configuration and repeatable mocked/HTTP verification.

## C. Validation results

| Command/check                                                                             | Result                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm exec next typegen`                                                                  | Passed during implementation                                                                                                                                                                                                                                |
| `pnpm exec tsc --noEmit`                                                                  | Passed, including final source                                                                                                                                                                                                                              |
| `pnpm run lint`                                                                           | Passed with no warnings                                                                                                                                                                                                                                     |
| `QUOTE_EMAIL_ENABLED=false pnpm run build`                                                | Passed with Next.js 16.4.2/Turbopack; all public routes generated                                                                                                                                                                                           |
| `pnpm test`                                                                               | 11 tests passed: configuration gates, invalid/tampered inputs, disabled transport, honeypot, provider failures, receipt-required success, duplicate/rate limits, escaping, and origin validation                                                            |
| `pnpm run i18n:check`                                                                     | 263 matching nonempty English/French keys; ICU placeholders match                                                                                                                                                                                           |
| `QUOTE_EMAIL_ENABLED=false pnpm exec next start --port 3001` then `pnpm run routes:check` | Passed: 14 pages, document/heading structure, metadata and no-domain indexing policy, seven English aliases, English default despite French cookie/header, 404 status/noindex, three favicon resources, robots/sitemap, and responsive image files          |
| `git diff --check`                                                                        | Passed                                                                                                                                                                                                                                                      |
| Browser responsive DOM checks                                                             | All 14 pages at 320, 375, 425, 768, 1024, and 1440px: 84 combinations; no horizontal overflow, one H1/main, alt attributes present, light color scheme. Earlier broader checks also covered form labels, ARIA references, footer counts, and unnamed links. |
| Browser interactions                                                                      | French/English service switch retained path/query/hash; no captured console warnings/errors. Mobile initial focus, wrapping, nested-popup Escape, restored focus/background, gallery pause state, and French 404 confirmed.                                 |
| Contact browser check                                                                     | With delivery explicitly disabled, valid French local submission returned a translated unavailable error, focused the summary, and retained entered values. No provider call or real email.                                                                 |

Failures addressed: the initial 320px French overflow, initial English-only 404, and initial lint warnings for intentionally responsive native images. The route test originally expected translated 404 content directly in HTTP HTML; the final check tests status/noindex while browser QA tests resumed translated content. One oversized browser batch timed out; the final matrix was rerun in bounded batches and completed.

Limits: practical DOM, visual, keyboard, token, and source checks are not full WCAG certification. No axe/Lighthouse run, screen-reader session, real-device Safari test, measured LCP/CLS/bundle comparison, or live email delivery test was performed. Configured-domain URL generation is unit-tested but the complete configured-domain deployment still needs its own build and route check. Node 22 prints experimental type-stripping/module-detection notices for the dependency-free test runner; tests pass. The browser success/reset path is covered by handler mocks and client source review, not a real delivery.

## D. Remaining configuration

1. Copy `.env.example` into the deployment environment. Set `NEXT_PUBLIC_SITE_URL` to the verified final HTTP(S) origin without a path, then rebuild. It is intentionally blank now. Verify canonical/hreflang, sitemap, robots, redirects, HTTPS, and preview-environment indexing separately. Run `AUDIT_BASE_URL=<preview-origin> AUDIT_SITE_ORIGIN=<configured-origin> pnpm run routes:check` for a configured build.
2. Configure `RESEND_API_KEY`, plain-address `QUOTE_FROM_EMAIL`, and `QUOTE_TO_EMAIL` as server secrets. Verify the actual sender domain and its provider-required DNS records in Resend. Enable `QUOTE_EMAIL_ENABLED=true` only after that setup and a separately authorized delivery test. Current public contact information is not automatically a verified sender.
3. Replace the per-process abuse guard with shared deployment/edge protection when using multiple instances; email-only limits can be bypassed with different addresses. No external service was connected.
4. Ensure the build environment can download the existing Google font, or plan a separately justified local-font change. Set deployment Node/pnpm versions compatible with this project.

## E. Before launch

- Business-owner review of English/French service scope and copy, including any existing claims, plus approved privacy/retention policy content for quote collection. No legal content or policy facts were invented.
- Finish screen-reader, real iOS/Android, reduced-motion/system-dark preference, and automated accessibility/performance checks on the deployed build; inspect actual Core Web Vitals rather than treating compressed image bytes as a performance score.
- After final origin and verified sender configuration, verify the configured metadata branch and authorize a controlled email delivery test. Keep delivery disabled until then.

## October 24 follow-up: locations and contact layout

Added English/French Montréal, Toronto, and Mississauga pages at `/service-areas/{city}` and `/fr/service-areas/{city}`. Each has distinct metadata, introductory/planning content, FAQs, visible links to all services and other cities, and Service structured data with city coverage. Links are available in the desktop/mobile Locations dropdown, homepage service-area section, and footer. The existing final-origin indexing gate is unchanged; configured sitemap coverage grows to 20 public URLs.

Restored the neutral shadcn input/focus tokens requested by the owner (`--input: oklch(0.922 0 0)`, `--ring: oklch(0.708 0 0)`). The contact form now uses `FieldGroup` with uniform 24px row/column gaps instead of spacing on a `display: contents` fieldset. Full-width groups span the two-column desktop grid; mobile remains a single column. Controls retain accessible focus/validation, and the project textarea has adequate initial height. The idle response no longer reserves an empty gap.

Validation: final `QUOTE_EMAIL_ENABLED=false pnpm run build`, `pnpm exec next typegen`, `pnpm exec tsc --noEmit`, targeted ESLint for changed files, `git diff --check`, 11 mocked `pnpm test` cases, and `pnpm run i18n:check` (334 matching keys) passed. `pnpm run routes:check` passed for all 20 pages. Browser checks passed for the six new pages at six widths (36 combinations), and both contact forms at six widths (12 combinations). Measured field gaps were 24px, idle input shadow was none, and no horizontal overflow was observed. Verified desktop/mobile menu destinations and same-city locale switching. Production console checks showed no errors/warnings.

During development, a breadcrumb translation namespace error was fixed and a dynamic city route was replaced by three explicit routes after the installed Next.js validator flagged URL data outside a Suspense boundary. A fresh development tab and client navigation confirmed that warning was resolved. The full repository lint run has six existing unused-variable warnings in `components/ui/infinite-slider.tsx`, outside this follow-up's edits; changed-file lint is clean. Shadcn CLI documentation lookup could not resolve DNS, so the existing installed components and official documentation were used. No actual email was sent, and no provider or production-domain setup was performed.
