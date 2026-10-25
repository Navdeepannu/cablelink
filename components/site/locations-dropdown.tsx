"use client";

import { useTranslations } from "next-intl";
import { ChevronDown, MapPin } from "lucide-react";
import { Link } from "@/app/i18n/navigation";
import { siteLocations } from "@/lib/site-locations";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LocationsDropdown({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Navigation");
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        openOnHover={!mobile}
        delay={100}
        closeDelay={150}
        className={cn(
          "text-foreground hover:text-muted-foreground focus-visible:outline-ring flex cursor-pointer items-center gap-1.5 font-medium transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4",
          mobile
            ? "w-full justify-between py-5 text-2xl tracking-tight"
            : "min-h-11 text-sm whitespace-nowrap",
        )}
      >
        {t("locations")}
        <ChevronDown aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={mobile ? 4 : 20}
        finalFocus={mobile ? false : undefined}
        className="w-60 max-w-[calc(100vw-2rem)]"
      >
        <DropdownMenuGroup>
          {siteLocations.map((location) => (
            <DropdownMenuLinkItem
              key={location.slug}
              closeOnClick
              render={<Link href={location.href} />}
              onClick={onNavigate}
              label={t(location.navigationKey)}
              className="min-h-11 cursor-pointer gap-3 px-3"
            >
              <MapPin aria-hidden="true" />
              {t(location.navigationKey)}
            </DropdownMenuLinkItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
