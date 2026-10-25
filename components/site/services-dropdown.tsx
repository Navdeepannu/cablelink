"use client";

import { useTranslations } from "next-intl";
import {
  Cable,
  Camera,
  ChevronDown,
  DoorOpen,
  Monitor,
  Network,
  RadioTower,
} from "lucide-react";
import { Link } from "@/app/i18n/navigation";
import { siteServices } from "@/lib/site-services";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const icons = [Cable, Camera, RadioTower, Network, DoorOpen, Monitor];

export function ServicesDropdown({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Services");
  const navigation = useTranslations("Navigation");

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
        {navigation("services")}
        <ChevronDown aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={mobile ? 4 : 20}
        finalFocus={mobile ? false : undefined}
        className="bg-muted w-[min(44rem,calc(100vw-2rem))]"
      >
        <DropdownMenuGroup className="ring-ring/15 bg-background grid grid-cols-1 gap-1 rounded-sm p-1.5 shadow-sm ring-1 sm:grid-cols-2 lg:grid-cols-3">
          {siteServices.map((service, index) => {
            const Icon = icons[index];
            return (
              <DropdownMenuLinkItem
                closeOnClick
                key={service.href}
                render={<Link href={service.href} />}
                onClick={onNavigate}
                label={t(service.titleKey)}
                className="min-h-16 cursor-pointer gap-3 px-3 py-4"
              >
                <Icon aria-hidden="true" />
                <span>{t(service.titleKey)}</span>
              </DropdownMenuLinkItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
