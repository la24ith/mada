import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const projects = await api.getProjects();
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await api.getProject(slug);
  if (!p) return {};
  return buildMetadata({ locale, path: `/projects/${slug}`, title: pick(p.title, locale), description: pick(p.summary, locale) });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = await api.getProject(slug);
  if (!p) notFound();
  const t = await getTranslations("projects");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  return (
    <>
      <PageHeader locale={locale} title={pick(p.title, locale)} intro={pick(p.summary, locale)}
        crumbs={[{ label: n("projects"), href: "/projects", path: "/projects" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div><h2 className="text-xl">{t("challenge")}</h2><p className="mt-2 text-ink-soft">{pick(p.challenge, locale)}</p></div>
            <div><h2 className="text-xl">{t("solution")}</h2><p className="mt-2 text-ink-soft">{pick(p.solution, locale)}</p></div>
            <div>
              <h2 className="text-xl">{t("results")}</h2>
              <ul className="mt-3 space-y-3">
                {p.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-3"><span className="mt-1 text-success"><CheckIcon /></span><span>{pick(r, locale)}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="card h-fit space-y-4">
            <div><p className="text-sm text-ink-soft">{c("sector")}</p><p className="font-semibold">{pick(p.sector, locale)}</p></div>
            <div><p className="text-sm text-ink-soft">{c("year")}</p><p className="font-semibold">{p.year}</p></div>
            <div>
              <p className="text-sm text-ink-soft">{c("tech")}</p>
              <ul className="mt-2 flex flex-wrap gap-2">{p.tech.map((x) => <li key={x} className="badge ltr-chunk">{x}</li>)}</ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
