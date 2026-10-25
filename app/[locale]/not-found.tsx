import { locale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/app/i18n/routing";
import { Link } from "@/app/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";

export default async function NotFound() {
  const requested = await locale();
  const language = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const t = await getTranslations({ locale: language, namespace: "NotFound" });
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center gap-6 px-5 pt-28 pb-20"
    >
      <h1 className="text-4xl font-medium tracking-tight">{t("title")}</h1>
      <p className="text-muted-foreground text-lg text-balance">
        {t("description")}
      </p>
      <Link href="/" locale={language}>
        <Button
          variant="default"
          className="h-auto min-h-11 cursor-pointer rounded-full px-4"
          size="lg"
        >
          {t("home")}
        </Button>
      </Link>
    </main>
  );
}
