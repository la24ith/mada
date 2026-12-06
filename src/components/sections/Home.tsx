import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowIcon } from "@/components/ui/Icons";
import { pick } from "@/lib/pick";
import type { Testimonial } from "@/services/types";

export async function Hero() {
  const t = await getTranslations("hero");
  const stats = [1, 2, 3] as const;
  return (
    <section className="relative overflow-hidden bg-brand-primary text-[#f2efe7]">
      <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-96 w-96 rounded-full bg-brand-secondary/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 start-10 h-80 w-80 rounded-full bg-brand-gold/20 blur-3xl" />
      <div className="container-page relative py-12 sm:py-20">
        <p className="mb-4 inline-block rounded-full border border-brand-gold/60 px-4 py-1 text-sm text-[#d8c49a]">{t("eyebrow")}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#dfe5df]">{t("subtitle")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/quote" className="btn btn-gold">{t("ctaPrimary")}</Link>
          <Link href="/services" className="btn border border-[#f2efe7]/40 text-[#f2efe7] hover:border-brand-gold">{t("ctaSecondary")}</Link>
        </div>
        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
          {stats.map((i) => (
            <div key={i}>
              <dt className="sr-only">{t(`stat${i}Label` as never)}</dt>
              <dd className="font-heading text-3xl font-bold text-[#d8c49a]">{t(`stat${i}` as never)}</dd>
              <p className="text-sm text-[#dfe5df]" aria-hidden="true">{t(`stat${i}Label` as never)}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const TECH = ["Flutter", "Next.js", "TypeScript", "ASP.NET", "Laravel", "PostgreSQL", "Supabase", "Python", "Docker", "Tailwind CSS"];

export function TechStack() {
  return (
    <ul className="flex flex-wrap gap-3">
      {TECH.map((x) => (
        <li key={x} className="ltr-chunk rounded-xl border border-line bg-bg-surface px-4 py-2 text-sm font-semibold text-ink">{x}</li>
      ))}
    </ul>
  );
}

export async function Testimonials({ items, locale }: { items: Testimonial[]; locale: string }) {
  const c = await getTranslations("common");
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((x) => (
        <li key={x.id} className="card">
          <figure>
            <blockquote className="text-ink">“{pick(x.text, locale)}”</blockquote>
            <figcaption className="mt-4 flex items-center justify-between gap-2 text-sm text-ink-soft">
              <span>{pick(x.author, locale)}</span>
              <span className="badge">{c("sample")}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export async function CtaBand() {
  const t = await getTranslations("home");
  const h = await getTranslations("hero");
  return (
    <section className="bg-brand-primary text-[#f2efe7]">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl">{t("ctaTitle")}</h2>
          <p className="mt-2 text-[#dfe5df]">{t("ctaText")}</p>
        </div>
        <Link href="/quote" className="btn btn-gold">{h("ctaPrimary")} <ArrowIcon /></Link>
      </div>
    </section>
  );
}
