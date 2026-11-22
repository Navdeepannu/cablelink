# Montréal-only website and policy cleanup

Implementation review: November 20, 2026. This is a source/testing record, not a public policy approval date. No deployment or real email/WhatsApp delivery was performed. This report supersedes the older two-region coverage and migrated-policy descriptions in the historical audit documents.

## 1. Files and pages updated

- `app/messages/{en,fr}.json`, `lib/site-config.ts`, `lib/site-locations.ts`: Montréal-only public copy, contact information, service and location metadata. The owner confirmed the existing +1 (905) 965-4088 number; it was retained.
- `components/site/{service-area,locations-dropdown,location-detail-page}.tsx`: one advertised location, the existing map/brand treatment and a direct Montréal navigation link. The homepage hero file, image implementation and existing animations are unchanged.
- `components/site/landing/{contact-form,quick-quote}.tsx`, `lib/quote-request.ts`: fixed Montréal location and server validation, translated privacy links, distinct quick-quote input IDs, and accessible postal/phone error references.
- `app/api/leads/route.ts`, `lib/quick-quote.ts`: owner-approved Resend delivery for quick quotes, using the same configuration gate as detailed inquiries. All quick-quote fields are included in the notification. No fabricated sender/customer email is needed. Validation, honeypot, per-instance bounded throttling, concurrent duplicate protection and receipt-based success are covered by local mocks. This is basic abuse protection, not a distributed rate limit.
- `lib/legal-content.ts`, `lib/legal-routes.ts`, `components/site/policy-page.tsx`, `app/[locale]/{privacy,terms,accessibility}/page.tsx`: six bilingual policy routes, shared existing typography, separately spaced email/telephone links, confirmed privacy contact. No unapproved effective/review date is rendered.
- `lib/migrated-content/`, `lib/migrated-{pages,content}.*`: EN guides/projects scoped to Montréal; six French guide counterparts added; French guide index populated. Original English publication dates remain; no publication date was invented for the new translations. Photos and factual visual descriptions remain.
- `components/site/language-switcher.tsx`: switching a guide preserves its path, query and fragment in both directions.
- `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/i18n/metadata.ts`, `scripts/generate-social-images.mjs`, `public/assets/seo/og-{en,fr}.png`: current geographic scope, translated metadata and social cards.

## 2. Geographic references and retired URLs

Toronto, GTA, Mississauga, Brampton and Ontario are removed from advertised coverage, service copy, FAQs, forms, guide/project content, structured data and generated social cards. Existing 905 contact details do not imply an Ontario service area.

`/service-areas/toronto`, `/service-areas/mississauga` and `/service-areas/brampton`, including `/fr` equivalents, now return real localized 404/noindex responses. `/en/...` aliases first permanently normalize to their unprefixed URL and then return 404. There is no misleading redirect to Montréal. Historical URLs remain in `lib/legacy-url-inventory.json` for regression coverage; unused historical image filenames may also remain. Neither advertises service coverage.

## 3. SEO and language behavior

The active inventory is 38 pages: 19 English and 19 French (home, six services, Montréal, three policies, guides index, projects, six guides). All have meaningful metadata, canonical URLs and EN/FR alternates. Retired geography is absent from navigation, sitemap and llms links. Existing HTTPS/canonical-host redirects, production-only indexing, API/404 noindex and legacy service redirects remain.

French routes are now present for every planning guide. This closes the prior English-only route gap; it does not constitute professional linguistic or legal certification. Have a qualified Québec reviewer approve customer/legal wording before publishing.

## 4. Legal wording

Privacy explains the two forms, their distinct fields, inquiry purposes, hosting/email recipients, technical requests/language cookie, possible processing outside Québec, purpose-based retention uncertainty, limited verified technical protections, rights and privacy-request options. It identifies **Tushar Narang — Owner and person responsible for protecting personal information**, `info@cablelinksolutions.ca`, and the confirmed telephone number. No arbitrary retention period, provider region or unseen operational control is asserted.

Terms distinguish general website information from project-specific agreements: an inquiry is not a booking, price guarantee or contract. Separate approved quotations govern scope/pricing/scheduling. No cancellation/refund/deposit/warranty policy or blanket liability waiver was invented; mandatory legal protections are preserved.

Accessibility is a concise voluntary commitment with contact alternatives. Ontario/AODA employee-count material is removed. WCAG is a technical reference, not a certification. Source and targeted browser checks support the described headings, labels, focus/keyboard navigation, skip link and reduced-motion handling. This is not a full assistive-technology or WCAG conformance audit.

### Official sources consulted

- [CAI: responsible person and privacy governance](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/responsable-protection-renseignements-personnels-entreprise): public contact details, governance, privacy requests, retention/destruction and system-project assessments.
- [CAI: use and communication, including outside Québec](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/utilisation-communication-renseignements-personnels): necessity/access limits and prior EFVP/written arrangements for processing outside Québec.
- [CAI: collection](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/collecte-renseignements-personnels_entreprises), [Law 25 overview](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25).
- [OQLF: French-language commerce and customer information](https://www.oqlf.gouv.qc.ca/francisation/droits_linguistiques/droits/langue-du-commerce-et-des-affaires.html), [Charter of the French Language](https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-11).

These informed implementation and the approval checklist. They do not establish CableLink's compliance or replace qualified Québec legal review.

## 5. Verified implementation facts and limits

- Owner confirmed Vercel, Resend, official phone and privacy contact. Quick-quote migration to Resend was separately authorized. Google Analytics is a future possibility, not enabled here.
- Public production homepage/privacy requests returned HTTPS 200 with Vercel response headers; the observed cookie name was `NEXT_LOCALE`. The accessible page snapshots referenced first-party Next scripts and local image assets. HTTPS/HSTS were observed publicly. No submissions were made to production.
- No Sanity integration, Google Analytics, tag manager or advertising tracker was found in this checkout. That does not establish the contents of an inaccessible hosting dashboard, other business systems or future deployments.
- Environment variable presence was checked without printing secret values. The delivery opt-in flag was absent locally; all builds/preview runs explicitly used `QUOTE_EMAIL_ENABLED=false`. Real credentials and account settings were not altered.
- No authenticated Vercel/Resend dashboard or provider-region evidence was available. The owner's vendor confirmation and public Vercel headers do not prove mailbox location, log retention, subprocessors, DPAs or Québec-only storage.
- Delivery requires `QUOTE_EMAIL_ENABLED=true`, valid `RESEND_API_KEY`, `QUOTE_FROM_EMAIL` and `QUOTE_TO_EMAIL`. The sender/domain must be verified in Resend and the actual recipient confirmed. Leave disabled until business/privacy/provider readiness is approved. In-memory throttling is local to a server process and can reset on serverless instances.
- Search Console ownership remains unverified; no token or DNS record was invented or configured.

## Owner Approval Required

- [ ] Approve EN/FR policy and customer wording with qualified Québec legal and French-language review. Confirm French customer service and actual project quotations/contracts meet applicable language requirements; route parity alone is not proof.
- [ ] Set and document retention/deletion rules for abandoned inquiries, completed projects, mailbox copies, exports, logs and backups, including applicable record-keeping duties. Then make the public explanation more specific where appropriate.
- [ ] Confirm Vercel function/log/backup settings; Resend account region, logs, subprocessors and retention; the receiving mailbox provider/storage; and any other business processing. Update the policy if these differ from the described flow.
- [ ] Complete/document the applicable privacy impact assessment (EFVP), including this electronic collection-system change and any processing outside Québec, and appropriate written provider arrangements before relevant processing. Have the privacy responsible person approve the assessment and safeguards.
- [ ] Confirm authorized access, account protection, privacy-request identity checks, access/correction response procedures, complaints handling and privacy incident register/notification process. These operational controls have not been verified or advertised as implemented.
- [ ] Approve the final content and actual effective/review date; only then populate `legalApprovalDate`. No public developer TODO or invented approval date is used.
- [ ] Keep optional analytics disabled. Before adding Google Analytics or similar tools, assess necessity, disclosures, transfers, consent controls and applicable Québec requirements; test refusal/withdrawal as well as acceptance.
- [ ] Before delivery is enabled, confirm the Resend sender/domain/recipient and have the owner authorize a separate end-to-end delivery test. This task used only mocks and disabled-delivery preview checks.

## Launch recommendations

Resolve the dependency security findings before deploying. The installed Next.js 16.4.2 emitted `SecurityFatalError` after successful page generation on the first build; repeating the same build succeeded. `pnpm audit --prod --json` reported 20 advisory entries (1 high, 16 moderate, 3 low), including Next.js fixes available in **16.4.5 or later**. Other findings include transitive tooling packages; assess the actual dependency paths/runtime exposure rather than assuming every advisory is exploitable. No package versions or lockfile were changed as part of this content/policy cleanup. See [Next.js advisory GHSA-vvgp-ww4w-46vf](https://github.com/vercel/next.js/security/advisories/GHSA-vvgp-ww4w-46vf) and the full audit output in the validation record.

Do a post-deployment check of the published policies, sitemap, retired URLs, canonical host/TLS and real production privacy settings. Submit the current sitemap through the owner's verified Search Console property when available. Do not promise local ranking or legal certification.

## Validation record

| Command/check actually executed | Result |
| --- | --- |
| `pnpm exec next typegen` | Passed; regenerated stale generated route references after the three location page removals. The initial `pnpm exec tsc --noEmit` had reported those stale `.next/types` imports; no source workaround was used. |
| `pnpm exec tsc --noEmit` | Passed after type generation and again after final source changes. |
| `pnpm test` | 23/23 passing, including both form handlers with local transport mocks, disabled delivery, invalid/tampered geography, bot rejection, provider failures, receipt-based success, repeat/concurrent limits, markup safety, contact/scope regression and retired routes. Node's experimental type-stripping/module-detection notices remain. |
| `pnpm i18n:check` | Passed: 328 matching, non-empty EN/FR messages and ICU placeholders. |
| `pnpm lint` | Exit 0; seven existing unused-code warnings in `app/[locale]/not-found.tsx` and `components/ui/infinite-slider.tsx`. No lint errors. These unchanged files were not rewritten for this content task. |
| `pnpm exec prettier --check lib/legal-content.ts lib/quick-quote.ts components/site/policy-page.tsx components/site/landing/quick-quote.tsx scripts/check-seo.mjs tests/quick-quote.test.ts tests/montreal-scope.test.ts` | Passed; final quick-quote/test edits were formatted again afterward. |
| `pnpm seo:images` | Generated both Montréal-only 1200×630 social cards. |
| `QUOTE_EMAIL_ENABLED=false pnpm build` | Final build passed on retry. Two preceding source revisions compiled/generated pages but exited 1 with Next's dependency `SecurityFatalError`; repeated commands passed. Do not mistake successful compilation for a security clearance. |
| `QUOTE_EMAIL_ENABLED=false pnpm exec next start --port 3001` then `pnpm seo:check` | Passed against the final production build: 38 pages, 843 internal links/anchors, 20 image URLs, unique metadata, canonical/hreflang, OG/Twitter, sitemap, robots, llms, legacy URL outcomes, noindex 404/API, redirects and HSTS. No POST was performed by the crawler. |
| `pnpm audit --prod --json` | Exit 1: 20 advisory entries (1 high, 16 moderate, 3 low). Full local output: `/private/tmp/cablelink-dependency-audit.json`. Next.js patches start at 16.4.5; dependency remediation remains a launch requirement. |
| `git diff --check` | Passed. |
| Hero SHA-256 comparison | Exact match to the pre-edit snapshot: `0879e8f60daaf17d18cfe5f28f4a4918f712fc1e8972978e81a93e369d581c3a`. |

Targeted browser checks used the local production build, with email explicitly disabled:

- French homepage, Privacy and a French guide at 320, 375, 425, 768, 1024 and 1440 CSS pixels: document width matched viewport; one H1; no homepage duplicate IDs. These are representative checks, not screenshots of every route at every breakpoint.
- Mobile menu opened with Enter, focused its Services control, closed with Escape and returned focus to the menu toggle; a visible focus outline was observed.
- Quick quote: missing-service French error announced through the alert; service selection advanced to the readonly Montréal/postal step and then the French phone/privacy step. No real submission was made. Detailed-form submission and provider outcomes were verified with mocks, not a production email.
- Guide language switching EN→FR and FR→EN retained `/blog/network-setup`, `?source=language-check` and `#related-guides`; the equivalent French anchor exists in the final build.
- French privacy contact visibly shows Tushar's confirmed responsibility and separate email/telephone targets; Montréal-only footer/navigation verified. No console warnings/errors were captured in these checked interactions.
- Source checks confirmed `motion-safe:scroll-smooth` and gallery `useReducedMotion`/static scrolling fallback. OS reduced-motion emulation and a full screen-reader/automated WCAG audit were not performed. Existing animation behavior was preserved.
- Static light-theme text token calculations against white: foreground 19.79:1, muted text 5.49:1, brand 11.48:1. These exceed 4.5:1 for those specific text/background pairs; this is not an exhaustive contrast audit of every interaction, image overlay or state.

A review screenshot was saved at `/private/tmp/cablelink-nov20-review/privacy-contact-fr.jpg`. Temporary viewport overrides were reset. Private production account settings, geographic data residency, professional legal/French review and actual email delivery remain unverified as described above.
