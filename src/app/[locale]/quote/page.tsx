import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { QuoteForm } from "@/components/forms/QuoteForm";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ service?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "quote" });
  return buildMetadata({ locale, path: "/quote", title: t("title"), description: t("intro") });
}

export default async function QuotePage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { service } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("quote");
  const services = await api.getServices();
  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <div className="card mx-auto max-w-3xl">
          <QuoteForm services={services.map((s) => ({ slug: s.slug, title: pick(s.title, locale) }))} defaultService={service} />
        </div>
      </Section>
    </>
  );
}
