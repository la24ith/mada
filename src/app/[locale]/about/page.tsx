import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return buildMetadata({ locale, path: "/about", title: t("title"), description: t("intro") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const [team, timeline] = await Promise.all([api.getTeam(), api.getTimeline()]);
  const values = t.raw("values") as { title: string; text: string }[];

  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card"><h2 className="text-xl">{t("visionTitle")}</h2><p className="mt-2 text-ink-soft">{t("vision")}</p></div>
          <div className="card"><h2 className="text-xl">{t("missionTitle")}</h2><p className="mt-2 text-ink-soft">{t("mission")}</p></div>
        </div>
      </Section>
      <Section title={t("valuesTitle")} tone="secondary">
        <ul className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="card"><h3 className="text-lg">{v.title}</h3><p className="mt-2 text-sm text-ink-soft">{v.text}</p></li>
          ))}
        </ul>
      </Section>
      <Section title={t("teamTitle")} subtitle={t("teamNote")}>
        <ul className="grid max-w-2xl gap-5 sm:grid-cols-2">
          {team.map((m) => {
            const name = pick(m.name, locale);
            const initial = name.replace(/^(المهندس|Eng\.)\s*/, "").slice(0, 1);
            return (
              <li key={m.id} className="card flex items-center gap-4">
                <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-primary font-heading text-xl text-brand-gold-light">
                  {initial}
                </span>
                <h3 className="text-lg">{name}</h3>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section title={t("timelineTitle")} tone="secondary">
        <ol className="relative space-y-8 border-s-2 border-brand-gold ps-6">
          {timeline.map((i) => (
            <li key={i.year} className="relative">
              <span aria-hidden="true" className="absolute -start-[34px] top-1.5 h-4 w-4 rounded-full border-2 border-brand-gold bg-bg-primary" />
              <p className="font-heading text-sm font-semibold text-gold-text">{i.year}</p>
              <h3 className="text-lg">{pick(i.title, locale)}</h3>
              <p className="text-ink-soft">{pick(i.text, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
