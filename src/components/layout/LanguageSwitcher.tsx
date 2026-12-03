"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/** يبدّل اللغة مع البقاء في الصفحة نفسها (REQ-13) */
export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <Link href={pathname as never} locale={other} hrefLang={other} lang={other}
      aria-label={t("switchLanguageLabel")} className="btn btn-outline !min-h-[40px] !px-3">
      {t("switchLanguage")}
    </Link>
  );
}
