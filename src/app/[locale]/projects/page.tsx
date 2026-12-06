import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/Cards";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ service?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return buildMetadata({ locale, path: "/projects", title: t("title"), description: t("intro") });
}

export default async function ProjectsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { service } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const [services, projects] = await Promise.all([api.getServices(), api.getProjects(service)]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition ${active ? "border-brand-primary bg-brand-primary text-[#f2efe7]" : "border-line bg-bg-surface text-ink hover:border-brand-gold"}`;

  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <nav aria-label={t("filterLabel")} className="mb-8">
          <ul className="flex flex-wrap gap-2">
            <li><Link href="/projects" className={chip(!service)} aria-current={!service ? "true" : undefined}>{t("filterAll")}</Link></li>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/projects?service=${s.slug}` as never} className={chip(service === s.slug)} aria-current={service === s.slug ? "true" : undefined}>
                  {pick(s.title, locale)}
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
