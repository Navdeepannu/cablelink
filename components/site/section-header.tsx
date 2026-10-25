import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Link } from "@/app/i18n/navigation";
import { buttonVariants } from "../ui/button";

interface SectionHeaderProps {
  eyebrow: string;
  subheading: ReactNode;
  description?: string;
  cta?: string;
  className?: string;
  layout?: "split" | "stacked";
}

export function SectionHeader({
  eyebrow,
  subheading,
  description,
  cta,
  className,
  layout = "split",
}: SectionHeaderProps) {
  return (
    <header className={cn("mb-10 md:mb-14", className)}>
      <p className="text-brand mb-4 text-sm font-medium">{eyebrow}</p>

      <div
        className={cn(
          "grid items-start gap-5",
          layout === "split" && "lg:grid-cols-2 lg:gap-12",
        )}
      >
        <h2 className="max-w-[16ch] text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
          {subheading}
        </h2>

        {(description || cta) && (
          <div
            className={cn(
              "flex max-w-xl flex-col items-start gap-4",
              layout === "split" && "md:pt-10",
            )}
          >
            {description && (
              <p className="text-muted-foreground text-base leading-relaxed text-balance sm:text-lg lg:justify-self-end lg:text-xl lg:leading-normal">
                {description}
              </p>
            )}

            {cta && (
              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 rounded-full px-3",
                )}
              >
                <span className="truncate px-1.5">{cta}</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
