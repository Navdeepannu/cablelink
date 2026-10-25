import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "@/app/globals.css";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/app/i18n/routing";
import { Navbar } from "@/components/site/landing/navbar";
import { Footer } from "@/components/site/landing/footer";
import { isSiteIndexable } from "@/lib/seo-policy";
import { getSiteOrigin } from "@/lib/site-config";
import { getMessages, getTranslations } from "next-intl/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteOrigin = getSiteOrigin();

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: siteOrigin } : {}),
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: isSiteIndexable()
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("Navigation");
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} light h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="selection:bg-brand flex min-h-full flex-col font-sans selection:text-white">
        <a
          href="#main-content"
          className="bg-background text-foreground focus-visible:outline-ring sr-only fixed top-3 left-3 z-50 rounded-md px-4 py-3 focus:not-sr-only focus:outline-2"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider
          messages={{
            Navigation: messages.Navigation,
            Contact: messages.Contact,
            Services: messages.Services,
            QuickQuote: messages.QuickQuote,
          }}
        >
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
