import { locale } from "next/root-params";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "@/app/i18n/routing";
import { metadataForPage } from "@/app/i18n/metadata";
import {
  legalContent,
  legalApprovalDate,
  privacyContact,
  type LegalPageKind,
} from "@/lib/legal-content";
import { business } from "@/lib/site-config";
import { Link } from "@/app/i18n/navigation";
import { Container } from "./container";
import { StructuredData } from "./structured-data";

async function policyContext(kind: LegalPageKind) {
  const language = await locale();
  if (!hasLocale(routing.locales, language)) notFound();
  return { language, content: legalContent[language][kind] };
}
export async function policyMetadata(kind: LegalPageKind) {
  const { language, content } = await policyContext(kind);
  return metadataForPage(
    language,
    `/${kind}`,
    content.metaTitle,
    content.description,
  );
}
export async function PolicyPage({ kind }: { kind: LegalPageKind }) {
  const { language, content } = await policyContext(kind);
  const t = await getTranslations("Legal");
  return (
    <main id="main-content" tabIndex={-1} className="pt-18">
      <StructuredData description={content.description} />
      <Container className="max-w-4xl py-12 md:py-20">
        <nav
          aria-label={t("breadcrumb")}
          className="mb-8 flex flex-wrap items-center gap-3 text-sm"
        >
          <Link
            href="/"
            className="text-muted-foreground inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            {t("home")}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{content.title}</span>
        </nav>
        <header className="mb-10">
          <h1 className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
            {content.title}
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-8">
            {content.description}
          </p>
          {legalApprovalDate && (
            <p className="text-muted-foreground mt-4 text-sm">
              {t("approvedDate", { date: legalApprovalDate })}
            </p>
          )}
        </header>
        <article className="typeset typeset-service">
          {content.sections.map((section) => (
            <section key={section.heading} className="mb-9">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <section
          className="border-border mt-12 border-t pt-8"
          aria-labelledby="policy-contact-heading"
        >
          <h2 id="policy-contact-heading" className="mb-4 text-2xl font-medium">
            {t("contact")}
          </h2>
          {kind === "privacy" && privacyContact && (
            <p className="mb-3">{privacyContact.title[language]}</p>
          )}
          <address className="flex flex-col items-start gap-2 not-italic">
            <a
              href={`mailto:${kind === "privacy" && privacyContact ? privacyContact.email : business.email}`}
              className="text-brand inline-flex min-h-11 items-center break-all underline underline-offset-4"
            >
              {kind === "privacy" && privacyContact
                ? privacyContact.email
                : business.email}
            </a>
            <a
              href={`tel:${business.telephone}`}
              className="text-brand inline-flex min-h-11 items-center underline underline-offset-4"
            >
              +1 (905) 965-4088
            </a>
          </address>
        </section>
      </Container>
    </main>
  );
}
