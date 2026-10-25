"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { getPathname, usePathname, useRouter } from "@/app/i18n/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const languages = [
  { label: "English", value: "en" },
  { label: "Français", value: "fr" },
];

export function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Select
      items={languages}
      value={locale}
      disabled={pending}
      onValueChange={(value) => {
        if ((value !== "en" && value !== "fr") || value === locale) return;
        const equivalentPath =
          value === "fr" && pathname.startsWith("/blog/") ? "/blog" : pathname;
        const suffix =
          equivalentPath === pathname
            ? window.location.search + window.location.hash
            : "";
        const href = `${getPathname({ locale: value, href: equivalentPath })}${suffix}`;
        startTransition(() =>
          router.replace(new URL(href, window.location.origin).href, {
            scroll: false,
          }),
        );
      }}
    >
      <SelectTrigger
        aria-label={t("language")}
        aria-busy={pending}
        className={
          mobile
            ? "h-12 w-full rounded-full px-4"
            : "hover:bg-muted h-11 rounded-full border-transparent bg-transparent px-3 shadow-none focus-visible:ring-2"
        }
      >
        <Languages
          aria-hidden="true"
          className="text-muted-foreground size-4 shrink-0"
        />
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} sideOffset={mobile ? 8 : 16}>
        <SelectGroup>
          {languages.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
