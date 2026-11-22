# Service-page SEO refinement

November 20, 2026. Local implementation only; no deployment, provider request or real form delivery.

## Scope and changes

All six existing service routes, in both English and French:

- `/services/structured-cabling`: network outlets, cable routes, terminations and project scope.
- `/services/cctv-installation`: camera placement, recording requirements, compatibility and privacy considerations.
- `/services/fiber-optic`: commercial building links, endpoints, pathways and optical compatibility.
- `/services/network-setup`: the existing network-rack/cabinet installation service; not silently expanded into managed IT.
- `/services/access-control-system`: doors, readers, controllers, wiring and responsibilities for credentials/software.
- `/services/device-installation`: kiosks/terminals, mounting, connectivity and equipment/software responsibilities.

Each page now has a Montréal-specific H1, distinct local-search title/description, two service-specific planning paragraphs, a quote-preparation checklist, three visible FAQs, a relevant planning-guide link, two related-service links, Montréal coverage link and a closing quote-request link. Existing introduction, scope lists, visuals, article width and CTA styles remain. Fibre and commercial-device headings reflect their actual commercial scope. Existing route URLs are unchanged.

The service JSON-LD now contains linked Service, WebPage and BreadcrumbList nodes, with configured absolute localized URLs, a service image, the correct language, Montréal/Québec coverage and existing confirmed organization contact details. Breadcrumbs match the visible Home → Services → current-page navigation. No office/address, ratings, prices, certifications or guarantees were invented. Without a configured origin, absolute entity IDs are not emitted. Existing canonical/hreflang, indexing gates and social metadata remain in place and were retested.

This follows Google's guidance on [helpful content, descriptive titles and crawlable links](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [breadcrumb markup](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). Structured data describes page content; it does not guarantee a rich result or ranking. FAQs remain visible content, without promising FAQ rich results.

## Files

- `app/messages/en.json`, `app/messages/fr.json`: distinct bilingual service copy and metadata.
- `lib/site-services.ts`: typed service namespaces and relevant guide/service relationships.
- `app/[locale]/services/service-detail-page.tsx`, `structured-cabling/page.tsx`: compose the expanded service-specific content.
- `app/[locale]/services/service-planning-content.tsx`: Server Components rendering translated planning and related resources.
- `app/[locale]/services/service-page-template.tsx`: existing layout, service schema and related resources.
- `components/site/service-structured-data.tsx`: escaped JSON-LD graph with verified facts only.
- `scripts/check-seo.mjs`: checks service schema, localized URLs/language, coverage, image availability, breadcrumb endpoints and matching visible H1.

## Validation actually performed

- `pnpm exec tsc --noEmit`: passed.
- `pnpm i18n:check`: 409 matching non-empty EN/FR messages and ICU placeholders passed.
- `pnpm test`: 23 tests passed, including existing scope and form mocks; no external delivery.
- `pnpm lint`: exit 0, no errors; seven existing unused-code warnings in unchanged not-found/infinite-slider files remain.
- `pnpm exec prettier --check` on the changed service components, schema helper, registry and SEO crawler: passed.
- `QUOTE_EMAIL_ENABLED=false pnpm build`: first invocation compiled and generated pages, then stopped at the existing Next.js security advisory gate; identical retry passed. The previously identified dependency security update remains required before deployment; dependencies were not changed in this service-content task.
- `QUOTE_EMAIL_ENABLED=false pnpm exec next start --port 3001` and `pnpm seo:check`: passed against the production build. Checked all 38 pages, 903 internal links/anchors, 20 image URLs, all twelve service graphs, canonical/hreflang, social metadata, sitemap, robots, llms, legacy route outcomes, 404/API noindex, host/HTTPS redirects and HSTS. No form POST.
- Browser: all twelve service pages at 320px and 1440px had one H1, the related-service section and no horizontal document overflow. Additional 375/425/768/1024px checks passed on EN/FR Structured Cabling and FR CCTV. Existing layout and expanded English article content were visually inspected. No console warnings/errors were captured during these checks. Viewport override was reset.
- `git diff --check`: passed. Homepage hero SHA-256 remains `0879e8f60daaf17d18cfe5f28f4a4918f712fc1e8972978e81a93e369d581c3a`.

These are source, local production-build, crawler and targeted browser checks. No Google Rich Results Test, Search Console verification, real indexing/ranking measurement or full accessibility certification was performed. Final professional French/business review and the existing privacy/provider approval checklist remain applicable before launch.
