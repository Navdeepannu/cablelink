import { cache } from "react";
import { locale } from "next/root-params";
import { notFound } from "next/navigation";
import { migratedContent } from "@/lib/migrated-content";
import { migratedPages } from "@/lib/migrated-pages";
import { metadataForPage } from "@/app/i18n/metadata";
import { Container } from "@/components/site/container";
import {
  ArticleStructuredData,
  StructuredData,
} from "@/components/site/structured-data";

const getContent = cache(async (pathname: string) => {
  const language = await locale();
  const entry = migratedPages.find(
    (page) => page.locale === language && page.path === pathname,
  );
  if (!entry) notFound();
  // Files contain sanitized, local snapshots of the owner's published content.
  const content = migratedContent.find(
    (page) => page.locale === language && page.path === pathname,
  );
  if (!content) notFound();
  return { language: entry.locale, content };
});
export async function migratedMetadata(pathname: string) {
  const { language, content } = await getContent(pathname);
  const languages = migratedPages
    .filter((entry) => entry.path === pathname)
    .map((entry) => entry.locale);
  const metadata = await metadataForPage(
    language,
    pathname,
    content.title,
    content.description,
    languages,
  );
  return pathname.startsWith("/blog/")
    ? {
        ...metadata,
        openGraph: {
          ...metadata.openGraph,
          type: "article" as const,
          ...(content.publishedTime
            ? { publishedTime: content.publishedTime }
            : {}),
        },
      }
    : metadata;
}
export async function MigratedPage({ pathname }: { pathname: string }) {
  const { language, content } = await getContent(pathname);
  return (
    <main id="main-content" tabIndex={-1} className="pt-18">
      {pathname.startsWith("/blog/") ? (
        <ArticleStructuredData
          title={content.heading}
          description={content.description}
          pathname={pathname}
          language={language}
          publishedTime={content.publishedTime}
          image={content.html.match(/<img[^>]*src="([^"]+)"/)?.[1]}
        />
      ) : pathname === "/service-areas/brampton" ? (
        <StructuredData
          name={content.heading}
          description={content.description}
          areaServed="Brampton, Ontario"
        />
      ) : (
        <StructuredData description={content.description} />
      )}

      <Container className="max-w-5xl py-12 md:py-20">
        <article
          className="typeset [&_a]:break-words [&_h1]:text-4xl [&_h1]:leading-tight [&_h1]:tracking-tight sm:[&_h1]:text-5xl [&_img]:h-auto [&_img]:max-w-full [&_nav]:text-sm"
          dangerouslySetInnerHTML={{ __html: content.html }}
        />
      </Container>
    </main>
  );
}
