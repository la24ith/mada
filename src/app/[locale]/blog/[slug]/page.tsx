import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { routing } from "@/i18n/routing";
import { abs, buildMetadata } from "@/lib/seo";
import { fmtDate, pick } from "@/lib/pick";
import { company, siteUrl } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostCard } from "@/components/sections/Cards";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const all = await api.getPosts({ pageSize: 1000 });
  return routing.locales.flatMap((locale) => all.items.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await api.getPost(slug);
  if (!p) return {};
  return buildMetadata({
    locale, path: `/blog/${slug}`, title: pick(p.title, locale), description: pick(p.excerpt, locale),
    type: "article", publishedTime: p.date,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = await api.getPost(slug);
  if (!p) notFound();
  const t = await getTranslations("blog");
  const c = await getTranslations("common");
  const n = await getTranslations("nav");
  const related = await api.getRelatedPosts(slug, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pick(p.title, locale),
    description: pick(p.excerpt, locale),
    datePublished: p.date,
    inLanguage: locale,
    mainEntityOfPage: abs(locale, `/blog/${slug}`),
    image: `${siteUrl}/og.png`,
    author: { "@type": "Organization", name: company.name },
    publisher: { "@type": "Organization", name: company.name, logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` } },
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHeader locale={locale} title={pick(p.title, locale)} intro={pick(p.excerpt, locale)}
        crumbs={[{ label: n("blog"), href: "/blog", path: "/blog" }]} />
      <Section>
        <article className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            <span className="badge">{t(`categories.${p.category}` as never)}</span>
            <time dateTime={p.date}>{fmtDate(p.date, locale)}</time>
            <span>{c("readingTime", { n: p.readingMinutes })}</span>
          </div>
          <div className="space-y-5 text-lg leading-loose">
            {p.blocks.map((b, i) =>
              b.type === "h2" ? <h2 key={i} className="pt-4 text-2xl">{pick(b.text, locale)}</h2>
              : b.type === "p" ? <p key={i}>{pick(b.text, locale)}</p>
              : (
                <ul key={i} className="list-disc space-y-2 ps-6 marker:text-brand-gold">
                  {b.items.map((it, j) => <li key={j}>{pick(it, locale)}</li>)}
                </ul>
              ),
            )}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label={t("tagLabel")}>
            {p.tags.map((tag) => (
              <li key={tag}><Link href={`/blog?tag=${tag}` as never} className="badge hover:border-brand-gold">#{tag}</Link></li>
            ))}
          </ul>
        </article>
      </Section>
      {related.length > 0 && (
        <Section title={t("related")} tone="secondary">
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => <PostCard key={r.slug} p={r} locale={locale} />)}
          </div>
        </Section>
      )}
    </>
  );
}
