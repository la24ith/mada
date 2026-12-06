import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ServiceIcon, ArrowIcon } from "@/components/ui/Icons";
import { fmtDate, pick } from "@/lib/pick";
import { optimized } from "@/lib/media";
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
  const c = await getTranslations("projects");
  return (
    <article className="card card-hover flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="badge">{c(`categories.${p.category}` as never)}</span>
        {p.cover && (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-bg-secondary p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={optimized(p.cover, 160)} alt="" width={56} height={56} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
          </span>
        )}
      </div>
      <h3 className="text-lg text-ink">
        <Link href={`/projects/${p.slug}` as never} className="hover:text-brand-secondary">{pick(p.title, locale)}</Link>
      </h3>
      <p className="mt-2 line-clamp-4 flex-1 text-sm text-ink-soft">{pick(p.summary, locale)}</p>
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
