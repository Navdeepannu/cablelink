"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/app/i18n/navigation";
import { cn } from "@/lib/utils";

// Keep the shared navigation entry point while the sole service area needs no menu.
export function LocationsDropdown({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Navigation");
  return (
    <Link
      href="/service-areas/montreal"
      onClick={onNavigate}
      className={cn(
        "text-foreground hover:text-muted-foreground focus-visible:outline-ring flex items-center font-medium transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4",
        mobile
          ? "w-full py-5 text-2xl tracking-tight"
          : "min-h-11 text-sm whitespace-nowrap",
      )}
    >
      {t("locationMontreal")}
    </Link>
  );
}
