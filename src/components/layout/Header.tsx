"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

const items = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/blog", key: "blog" },
  { href: "/careers", key: "careers" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg-primary/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={t("home")}><Logo className="text-ink" /></Link>

        <nav aria-label={t("main")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((i) => (
              <li key={i.key}>
                <Link href={i.href} aria-current={active(i.href) ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:text-brand-secondary ${active(i.href) ? "text-brand-secondary underline decoration-brand-gold decoration-2 underline-offset-8" : "text-ink"}`}>
                  {t(i.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href="/quote" className="btn btn-gold hidden sm:inline-flex !min-h-[40px]">{t("quote")}</Link>
          <button type="button" className="btn btn-outline !min-h-[40px] !px-3 lg:hidden" aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? t("closeMenu") : t("menu")} onClick={() => setOpen((v) => !v)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t("main")} className="border-t border-line bg-bg-primary lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {items.map((i) => (
              <li key={i.key}>
                <Link href={i.href} aria-current={active(i.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 font-medium ${active(i.href) ? "bg-bg-secondary text-brand-secondary" : "text-ink"}`}>
                  {t(i.key)}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/quote" className="btn btn-gold w-full">{t("quote")}</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
