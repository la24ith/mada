import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { routing } from "@/i18n/routing";
import { abs, buildMetadata } from "@/lib/seo";
import { fmtDate, pick } from "@/lib/pick";
import { company, siteUrl } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { JobForm } from "@/components/forms/JobForm";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const jobs = await api.getJobs();
  return routing.locales.flatMap((locale) => jobs.map((j) => ({ locale, slug: j.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const j = await api.getJob(slug);
  if (!j) return {};
  return buildMetadata({ locale, path: `/careers/${slug}`, title: pick(j.title, locale), description: pick(j.summary, locale) });
}

export default async function JobPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const j = await api.getJob(slug);
  if (!j) notFound();
  const t = await getTranslations("careers");
  const n = await getTranslations("nav");

  const validThrough = new Date(new Date(j.postedAt).getTime() + 90 * 864e5).toISOString().slice(0, 10);
  const ld = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: pick(j.title, locale),
    description: `<p>${pick(j.summary, locale)}</p><ul>${j.requirements.map((r) => `<li>${pick(r, locale)}</li>`).join("")}</ul>`,
    datePosted: j.postedAt,
    validThrough,
    employmentType: j.type.en.toLowerCase().includes("part") ? "PART_TIME" : "FULL_TIME",
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: { "@type": "Country", name: "Any" },
    hiringOrganization: { "@type": "Organization", name: company.name, sameAs: siteUrl },
    url: abs(locale, `/careers/${slug}`),
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHeader locale={locale} title={pick(j.title, locale)} intro={pick(j.summary, locale)}
        crumbs={[{ label: n("careers"), href: "/careers", path: "/careers" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-3">
            <div className="flex flex-wrap gap-2">
              <span className="badge">{pick(j.department, locale)}</span>
              <span className="badge">{pick(j.type, locale)}</span>
              <span className="badge">{pick(j.location, locale)}</span>
              <span className="badge">{t("posted")} {fmtDate(j.postedAt, locale)}</span>
            </div>
            <div>
              <h2 className="text-xl">{t("responsibilities")}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-6 marker:text-brand-gold">{j.responsibilities.map((r, i) => <li key={i}>{pick(r, locale)}</li>)}</ul>
            </div>
            <div>
              <h2 className="text-xl">{t("requirements")}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-6 marker:text-brand-gold">{j.requirements.map((r, i) => <li key={i}>{pick(r, locale)}</li>)}</ul>
            </div>
          </div>
          <div className="card h-fit lg:col-span-2">
            <h2 className="text-xl">{t("applyTitle")}</h2>
            <p className="mb-5 mt-1 text-sm text-ink-soft">{t("applyNote")}</p>
            <JobForm jobSlug={j.slug} />
          </div>
        </div>
      </Section>
    </>
  );
}
