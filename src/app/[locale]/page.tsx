import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { siteUrl, company } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand, Hero, Testimonials, TechStack } from "@/components/sections/Home";
import { PostCard, ProjectCard, ServiceCard } from "@/components/sections/Cards";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const m = buildMetadata({ locale, path: "", title: `${t("siteName")} | ${t("tagline")}`, description: t("description") });
  return { ...m, title: { absolute: `${t("siteName")} | ${t("tagline")}` } };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const c = await getTranslations("common");
  const m = await getTranslations("meta");
  const [services, projects, testimonials, posts] = await Promise.all([
    api.getServices(), api.getProjects(), api.getTestimonials(), api.getPosts({ pageSize: 3 }),
  ]);

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.nameAr,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: m("description"),
    email: company.email,
    telephone: `+${company.phoneDigits}`,
  };

  return (
    <>
      <JsonLd data={org} />
      <Hero />
      <Section title={t("servicesTitle")} subtitle={t("servicesSub")}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} s={s} locale={locale} />)}
        </div>
      </Section>
      <Section title={t("projectsTitle")} subtitle={t("projectsSub")} tone="secondary">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} locale={locale} />)}
        </div>
        <div className="mt-8"><Link href="/projects" className="btn btn-outline">{c("viewAll")}</Link></div>
      </Section>
      <Section title={t("techTitle")} subtitle={t("techSub")}><TechStack /></Section>
      <Section title={t("testimonialsTitle")} tone="secondary">
        <Testimonials items={testimonials} locale={locale} />
      </Section>
      <Section title={t("postsTitle")} subtitle={t("postsSub")}>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.items.map((p) => <PostCard key={p.slug} p={p} locale={locale} />)}
        </div>
        <div className="mt-8"><Link href="/blog" className="btn btn-outline">{c("viewAll")}</Link></div>
      </Section>
      <CtaBand />
    </>
  );
}
