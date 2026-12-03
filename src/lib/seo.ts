import type { Metadata } from "next";
import { siteUrl } from "./site";
import { locales } from "./site";

type Opts = {
  locale: string;
  /** المسار بدون لغة، مثل "/services/ai" أو "" للرئيسية */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/** عنوان ووصف فريدان + canonical + hreflang + Open Graph + Twitter (REQ-18, REQ-19) */
export function buildMetadata({ locale, path, title, description, type = "website", publishedTime }: Opts): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${siteUrl}/${l}${path}`;
  languages["x-default"] = `${siteUrl}/ar${path}`;
  const image = `${siteUrl}/og.png`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: locale === "ar" ? "مدى" : "Mada",
      locale: locale === "ar" ? "ar_AR" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AR"],
      type,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const abs = (locale: string, path: string) => `${siteUrl}/${locale}${path}`;
