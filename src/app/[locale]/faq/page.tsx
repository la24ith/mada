import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  return buildMetadata({ locale, path: "/faq", title: t("title"), description: t("intro") });
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const faqs = await api.getGeneralFaqs();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: pick(f.q, locale), acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) } })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <div className="max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="card">
              <summary className="cursor-pointer font-semibold text-ink">{pick(f.q, locale)}</summary>
              <p className="mt-3 text-ink-soft">{pick(f.a, locale)}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
