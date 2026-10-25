"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/app/i18n/navigation";
import { useTranslations } from "next-intl";
import { LocationsDropdown } from "../locations-dropdown";
import { ServicesDropdown } from "../services-dropdown";
import { LanguageSwitcher } from "../language-switcher";
import { Menu, Phone, X } from "lucide-react";

import { Container } from "../container";
import { Logo } from "../logo";

const PHONE_NUMBER = "+19059654088";
const menuItems = [
  { key: "whyUs", href: "/#why-choose-us" },
  { key: "faqs", href: "/#faqs" },
  { key: "contact", href: "/#contact" },
] as const;

const callButtonClass = `
  inline-flex h-12 shrink-0
  items-center justify-center gap-2
  rounded-full border border-white/10
  bg-brand px-5 text-sm font-medium
  leading-none whitespace-nowrap text-white
  shadow-md shadow-black/15
  ring-1 ring-brand/20
  transition-colors duration-200
  hover:bg-brand/90
  focus-visible:outline-none
  focus-visible:ring-4
  focus-visible:ring-brand/25
`;

export function Navbar() {
  const t = useTranslations("Navigation");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const callLabel = t("callNow");

  // Navbar border on scroll.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Mobile menu behavior.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.documentElement.style.overflow;
    const background = [
      document.querySelector("main"),
      document.querySelector("footer"),
    ].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );
    const previousInert = background.map((element) => element.inert);
    background.forEach((element) => {
      element.inert = true;
    });
    document
      .getElementById("mobile-navigation")
      ?.querySelector<HTMLElement>("button, a[href]")
      ?.focus();

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleEscape = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        (event.target instanceof Element &&
          event.target.closest('[role="menu"], [role="listbox"]'))
      )
        return;
      if (event.key === "Tab") {
        const controls = Array.from(
          headerRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex="0"]',
          ) ?? [],
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first && last) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last &&
          first
        ) {
          event.preventDefault();
          first.focus();
        }
      }
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        !(
          event.target instanceof Element &&
          event.target.closest('[role="menu"], [role="listbox"]')
        )
      ) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleBreakpointChange = () => {
      if (mediaQuery.matches) {
        setMenuOpen(false);
      }
    };

    document.documentElement.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);
    mediaQuery.addEventListener("change", handleBreakpointChange);

    handleBreakpointChange();

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      background.forEach((element, index) => {
        element.inert = previousInert[index];
      });

      document.removeEventListener("keydown", handleEscape);

      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      role={menuOpen ? "dialog" : undefined}
      aria-modal={menuOpen ? true : undefined}
      aria-label={menuOpen ? t("mobile") : undefined}
      className={`bg-background fixed inset-x-0 top-0 z-40 h-18 border-b transition-colors duration-200 ease-out ${
        isScrolled ? "border-border" : "border-transparent"
      }`}
    >
      <Container>
        <nav
          aria-label={t("primary")}
          className="flex h-18 items-center justify-between gap-6"
        >
          {/* Logo + desktop links */}
          <div className="flex min-w-0 items-center gap-8 xl:gap-12">
            <Link
              href="/"
              aria-label={t("home")}
              className="flex shrink-0 items-center"
              onClick={closeMenu}
            >
              <Logo />
            </Link>

            <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
              <li>
                <ServicesDropdown />
              </li>
              <li>
                <LocationsDropdown />
              </li>
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-muted-foreground focus-visible:outline-ring inline-flex min-h-11 items-center text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop actions */}
          <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex">
            <LanguageSwitcher />

            <a href={`tel:${PHONE_NUMBER}`} className={callButtonClass}>
              <Phone aria-hidden="true" className="size-4 shrink-0" />
              <span>{callLabel}</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="border-border text-foreground hover:bg-muted focus-visible:outline-ring ml-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-border bg-background absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t lg:hidden"
        >
          <Container className="pt-8 pb-10">
            <nav aria-label={t("mobile")}>
              <ul className="flex flex-col">
                <li className="border-border/60 border-b">
                  <ServicesDropdown mobile onNavigate={closeMenu} />
                </li>
                <li className="border-border/60 border-b">
                  <LocationsDropdown mobile onNavigate={closeMenu} />
                </li>
                {menuItems.map((item) => (
                  <li key={item.href} className="border-border/60 border-b">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="text-foreground hover:text-muted-foreground focus-visible:outline-ring block py-5 text-2xl font-medium tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile actions */}
            <div className="mt-10 flex flex-col gap-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                onClick={closeMenu}
                className={`${callButtonClass} w-full`}
              >
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                <span>{callLabel}</span>
              </a>

              <LanguageSwitcher mobile />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navbar;
