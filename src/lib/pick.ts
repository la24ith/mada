import type { L10n } from "@/services/types";
export const pick = (v: L10n, locale: string) => (locale === "en" ? v.en : v.ar);
export const fmtDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
