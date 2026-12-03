export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** بيانات التواصل — استبدل القيم التجريبية ببيانات الشركة. */
export const company = {
  name: "Mada",
  nameAr: "مدى",
  email: "info@example.com",
  phone: "+000 000 0000",
};

export const locales = ["ar", "en"] as const;
