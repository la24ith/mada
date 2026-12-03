import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { api } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { PostCard } from "@/components/sections/Cards";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

type SP = { page?: string; q?: string; category?: string; tag?: string };
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<SP> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return buildMetadata({ locale, path: "/blog", title: t("title"), description: t("intro") });
}

const CATEGORIES = ["ai", "software", "automation", "business"] as const;

export default async function BlogPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const c = await getTranslations("common");

  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const data = await api.getPosts({ page, q: sp.q, category: sp.category, tag: sp.tag });

  const qs = (over: Partial<SP>) => {
    const p = new URLSearchParams();
    const m = { ...sp, ...over };
    (Object.entries(m) as [string, string | undefined][]).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return `/blog${s ? `?${s}` : ""}`;
  };
  const filtered = Boolean(sp.q || sp.category || sp.tag);
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition ${active ? "border-brand-primary bg-brand-primary text-[#f2efe7]" : "border-line bg-bg-surface text-ink hover:border-brand-gold"}`;

  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <form method="get" role="search" className="mb-6 flex max-w-xl gap-2">
          <label htmlFor="blog-q" className="sr-only">{t("searchLabel")}</label>
          <input id="blog-q" name="q" type="search" defaultValue={sp.q ?? ""} placeholder={t("searchPlaceholder")} className="input flex-1" />
          {sp.category && <input type="hidden" name="category" value={sp.category} />}
          <button type="submit" className="btn btn-primary">{t("searchButton")}</button>
        </form>

        <nav aria-label={t("categoryLabel")} className="mb-8">
          <ul className="flex flex-wrap gap-2">
            <li><Link href={qs({ category: undefined, page: undefined }) as never} className={chip(!sp.category)}>{c("all")}</Link></li>
            {CATEGORIES.map((k) => (
              <li key={k}>
                <Link href={qs({ category: k, page: undefined }) as never} className={chip(sp.category === k)} aria-current={sp.category === k ? "true" : undefined}>
                  {t(`categories.${k}` as never)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {filtered && (
          <p className="mb-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft" role="status">
            <span>{t("results", { n: data.total })}{sp.tag ? ` · #${sp.tag}` : ""}</span>
            <Link href="/blog" className="font-semibold text-brand-secondary underline">{t("clear")}</Link>
          </p>
        )}

        {data.items.length === 0 ? (
          <p className="text-ink-soft">{t("noResults")}</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => <PostCard key={p.slug} p={p} locale={locale} />)}
          </div>
        )}

        {data.pages > 1 && (
          <nav aria-label={t("pagination")} className="mt-10 flex items-center justify-between gap-4">
            {data.page > 1 ? (
              <Link href={qs({ page: String(data.page - 1) }) as never} rel="prev" className="btn btn-outline">{t("previous")}</Link>
            ) : <span />}
            <span className="text-sm text-ink-soft">{t("pageOf", { page: data.page, pages: data.pages })}</span>
            {data.page < data.pages ? (
              <Link href={qs({ page: String(data.page + 1) }) as never} rel="next" className="btn btn-outline">{t("next")}</Link>
            ) : <span />}
          </nav>
        )}
      </Section>
      <Section tone="secondary">
        <div className="max-w-xl">
          <h2 className="mb-3 text-xl">{t("newsletterTitle")}</h2>
          <NewsletterForm idPrefix="blog-nl" />
        </div>
      </Section>
    </>
  );
}
