import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { routing } from "@/i18n/routing";
import { abs, buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { company } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { CheckIcon } from "@/components/ui/Icons";
import { ProjectCard } from "@/components/sections/Cards";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const services = await api.getServices();
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = await api.getService(slug);
  if (!s) return {};
  return buildMetadata({ locale, path: `/services/${slug}`, title: pick(s.title, locale), description: pick(s.summary, locale) });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = await api.getService(slug);
  if (!s) notFound();
  const t = await getTranslations("services");
  const n = await getTranslations("nav");
  const projects = await api.getProjects(slug);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pick(s.title, locale),
    description: pick(s.description, locale),
    url: abs(locale, `/services/${slug}`),
    provider: { "@type": "Organization", name: company.name },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: pick(f.q, locale), acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) } })),
  };

  return (
    <>
      <JsonLd data={[ld, faqLd]} />
      <PageHeader locale={locale} title={pick(s.title, locale)} intro={pick(s.summary, locale)}
        crumbs={[{ label: n("services"), href: "/services", path: "/services" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg text-ink">{pick(s.description, locale)}</p>
            <h2 className="mt-8 text-xl">{t("featuresTitle")}</h2>
            <ul className="mt-4 space-y-3">
              {s.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3"><span className="mt-1 text-brand-secondary"><CheckIcon /></span><span>{pick(f, locale)}</span></li>
              ))}
            </ul>
          </div>
          <aside className="card h-fit">
            <h2 className="text-lg">{t("techTitle")}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.tech.map((x) => <li key={x} className="badge ltr-chunk">{x}</li>)}
            </ul>
            <Link href={`/quote?service=${s.slug}` as never} className="btn btn-gold mt-6 w-full">{t("ctaButton")}</Link>
          </aside>
        </div>
      </Section>
      <Section title={t("faqTitle")} tone="secondary">
        <div className="max-w-3xl space-y-3">
          {s.faqs.map((f, i) => (
            <details key={i} className="card group">
              <summary className="cursor-pointer font-semibold text-ink">{pick(f.q, locale)}</summary>
              <p className="mt-3 text-ink-soft">{pick(f.a, locale)}</p>
            </details>
          ))}
        </div>
      </Section>
      {projects.length > 0 && (
        <Section title={t("relatedProjects")}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => <ProjectCard key={p.slug} p={p} locale={locale} />)}
          </div>
        </Section>
      )}
    </>
  );
}
