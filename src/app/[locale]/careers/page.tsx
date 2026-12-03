import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ArrowIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "careers" });
  return buildMetadata({ locale, path: "/careers", title: t("title"), description: t("intro") });
}

export default async function CareersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("careers");
  const c = await getTranslations("common");
  const jobs = await api.getJobs();
  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        {jobs.length === 0 ? <p className="text-ink-soft">{t("empty")}</p> : (
          <ul className="grid gap-5 md:grid-cols-2">
            {jobs.map((j) => (
              <li key={j.slug} className="card card-hover flex flex-col">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="badge">{pick(j.department, locale)}</span>
                  <span className="badge">{pick(j.type, locale)}</span>
                  <span className="badge">{pick(j.location, locale)}</span>
                </div>
                <h2 className="text-lg">{pick(j.title, locale)}</h2>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{pick(j.summary, locale)}</p>
                <Link href={`/careers/${j.slug}` as never} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-secondary hover:underline">
                  {c("learnMore")} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
