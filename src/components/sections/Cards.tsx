import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ServiceIcon, ArrowIcon } from "@/components/ui/Icons";
import { fmtDate, pick } from "@/lib/pick";
import type { PostWithMeta, Project, Service } from "@/services/types";

export async function ServiceCard({ s, locale }: { s: Service; locale: string }) {
  const t = await getTranslations("common");
  return (
    <article className="card card-hover flex h-full flex-col">
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-secondary text-brand-secondary">
        <ServiceIcon name={s.icon} />
      </span>
      <h3 className="text-lg text-ink">{pick(s.title, locale)}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-soft">{pick(s.summary, locale)}</p>
      <Link href={`/services/${s.slug}` as never}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-secondary hover:underline">
        {t("learnMore")} <ArrowIcon />
      </Link>
    </article>
  );
}

export async function ProjectCard({ p, locale }: { p: Project; locale: string }) {
  const t = await getTranslations("common");
  return (
    <article className="card card-hover flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <span className="badge">{pick(p.sector, locale)}</span>
        <span className="text-xs text-ink-soft">{p.year}</span>
      </div>
      <h3 className="text-lg text-ink">{pick(p.title, locale)}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-soft">{pick(p.summary, locale)}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.tech.map((x) => <li key={x} className="badge ltr-chunk">{x}</li>)}
      </ul>
      <Link href={`/projects/${p.slug}` as never}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-secondary hover:underline">
        {t("learnMore")} <ArrowIcon />
      </Link>
    </article>
  );
}

export async function PostCard({ p, locale }: { p: PostWithMeta; locale: string }) {
  const t = await getTranslations("common");
  const b = await getTranslations("blog");
  return (
    <article className="card card-hover flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-ink-soft">
        <span className="badge">{b(`categories.${p.category}` as never)}</span>
        <span>{t("readingTime", { n: p.readingMinutes })}</span>
      </div>
      <h3 className="text-lg text-ink">
        <Link href={`/blog/${p.slug}` as never} className="hover:text-brand-secondary">{pick(p.title, locale)}</Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-ink-soft">{pick(p.excerpt, locale)}</p>
      <time dateTime={p.date} className="mt-4 text-xs text-ink-soft">{fmtDate(p.date, locale)}</time>
    </article>
  );
}
