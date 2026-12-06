export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** بيانات التواصل — استبدل القيم التجريبية ببيانات الشركة. */
export const company = {
  name: "Mada",
  nameAr: "مدى",
  email: "info@example.com",
  phone: "+963 998 306 757",
  /** بصيغة دولية بدون + أو مسافات (لروابط tel: و wa.me) */
  phoneDigits: "963998306757",
};

export const locales = ["ar", "en"] as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${company.phoneDigits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
