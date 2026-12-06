import { useTranslations } from "next-intl";

/** الشعار الرسمي + اسم الشركة حسب اللغة. نسختان: داكنة للوضع الفاتح وفاتحة للوضع الداكن. */
export function Logo({ className = "", showName = true }: { className?: string; showName?: boolean }) {
  const t = useTranslations("meta");
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={360} height={147} loading="lazy" decoding="async" className="logo-for-light h-9 w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-light.png" alt="" width={360} height={147} loading="lazy" decoding="async" className="logo-for-dark h-9 w-auto" />
      {showName && <span className="font-heading text-xl font-bold">{t("siteName")}</span>}
    </span>
  );
}
