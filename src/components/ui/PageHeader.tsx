import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "./JsonLd";
import { abs } from "@/lib/seo";

export type Crumb = { label: string; href?: string; path?: string };

/** رأس صفحة: H1 واحد + مسار تنقل + BreadcrumbList JSON-LD (REQ-21, REQ-23) */
export async function PageHeader({
  locale, title, intro, crumbs = [],
}: { locale: string; title: string; intro?: string; crumbs?: Crumb[] }) {
  const t = await getTranslations("nav");
  const all: Crumb[] = [{ label: t("home"), href: "/", path: "" }, ...crumbs, { label: title }];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.path !== undefined ? { item: abs(locale, c.path) } : {}),
    })),
  };
  return (
    <header className="border-b border-line bg-bg-secondary">
      <JsonLd data={ld} />
      <div className="container-page py-10 sm:py-14">
        <nav aria-label={t("breadcrumb")} className="mb-4 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            {all.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {c.href && i < all.length - 1 ? (
                  <Link href={c.href as never} className="hover:text-brand-secondary hover:underline">{c.label}</Link>
                ) : (
                  <span aria-current={i === all.length - 1 ? "page" : undefined}>{c.label}</span>
                )}
                {i < all.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-3xl text-ink sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-ink-soft">{intro}</p>}
      </div>
    </header>
  );
}
