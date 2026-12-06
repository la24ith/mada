import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/Cards";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return buildMetadata({ locale, path: "/projects", title: t("title"), description: t("intro") });
}

export default async function ProjectsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const all = await api.getProjects();
  const projects = category ? all.filter((p) => p.category === category) : all;
  const CATS = ["e-commerce", "real-estate", "health", "admin"] as const;

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition ${active ? "border-brand-primary bg-brand-primary text-[#f2efe7]" : "border-line bg-bg-surface text-ink hover:border-brand-gold"}`;

  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <nav aria-label={t("filterLabel")} className="mb-8">
          <ul className="flex flex-wrap gap-2">
            <li><Link href="/projects" className={chip(!category)} aria-current={!category ? "true" : undefined}>{t("filterAll")}</Link></li>
            {CATS.map((k) => (
              <li key={k}>
                <Link href={`/projects?category=${k}` as never} className={chip(category === k)} aria-current={category === k ? "true" : undefined}>
                  {t(`categories.${k}` as never)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {projects.length === 0 ? (
          <p className="text-ink-soft">{t("empty")}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => <ProjectCard key={p.slug} p={p} locale={locale} />)}
          </div>
        )}
      </Section>
    </>
  );
}
