import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "always",
});

export const dirOf = (locale: string) => (locale === "ar" ? "rtl" : "ltr");
