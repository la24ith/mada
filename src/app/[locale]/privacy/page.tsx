import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return buildMetadata({ locale, path: "/privacy", title: t("title"), description: t("updated") });
}

export default async function LegalPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const sections = t.raw("sections") as { title: string; body: string }[];
  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("updated")} />
      <Section>
        <div className="max-w-3xl space-y-8">
          <p className="rounded-xl border border-warning bg-bg-surface p-3 text-sm text-gold-text">{t("draft")}</p>
          {sections.map((s) => (
            <section key={s.title}><h2 className="text-xl">{s.title}</h2><p className="mt-2 text-ink-soft">{s.body}</p></section>
          ))}
        </div>
      </Section>
    </>
  );
}
