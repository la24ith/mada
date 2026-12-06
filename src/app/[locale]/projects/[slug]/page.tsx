import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { api } from "@/services";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { pick } from "@/lib/pick";
import { isVideo, optimized } from "@/lib/media";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const projects = await api.getProjects();
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await api.getProject(slug);
  if (!p) return {};
  return buildMetadata({ locale, path: `/projects/${slug}`, title: pick(p.title, locale), description: pick(p.summary, locale).slice(0, 160) });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = await api.getProject(slug);
  if (!p) notFound();
  const t = await getTranslations("projects");
  const n = await getTranslations("nav");
  const c = await getTranslations("common");

  const media = p.media.map((m) => m.trim());
  const videos = media.filter(isVideo);
  const images = media.filter((m) => !isVideo(m));

  return (
    <>
      <PageHeader locale={locale} title={pick(p.title, locale)} intro={pick(p.summary, locale)}
        crumbs={[{ label: n("projects"), href: "/projects", path: "/projects" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-xl">{t("highlights")}</h2>
              <ul className="mt-4 space-y-3">
                {p.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3"><span className="mt-1 shrink-0 text-success"><CheckIcon /></span><span>{pick(h, locale)}</span></li>
                ))}
              </ul>
            </div>

            {videos.length > 0 && (
              <div>
                <h2 className="text-xl">{t("demo")}</h2>
                <div className="mt-4 space-y-4">
                  {videos.map((v) => (
                    <video key={v} controls preload="metadata" playsInline className="max-h-[75vh] w-full rounded-2xl border border-line bg-black">
                      <source src={v} type="video/mp4" />
                    </video>
                  ))}
                </div>
              </div>
            )}

            {images.length > 0 && (
              <div>
                <h2 className="text-xl">{t("screens")}</h2>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.map((src, i) => (
                    <li key={src} className="overflow-hidden rounded-xl border border-line bg-bg-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={optimized(src, 700)} alt={`${pick(p.title, locale)} ${i + 1}`} loading="lazy" decoding="async" className="h-auto w-full" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="card h-fit space-y-4">
            {p.cover && (
              <span className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-line bg-bg-secondary p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={optimized(p.cover, 240)} alt="" width={96} height={96} className="max-h-full max-w-full object-contain" />
              </span>
            )}
            <div><p className="text-sm text-ink-soft">{c("sector")}</p><p className="font-semibold">{t(`categories.${p.category}` as never)}</p></div>
            {p.architecture && <div><p className="text-sm text-ink-soft">{t("architecture")}</p><p className="ltr-chunk font-semibold">{p.architecture}</p></div>}
            <div>
              <p className="text-sm text-ink-soft">{c("tech")}</p>
              <ul className="mt-2 flex flex-wrap gap-2">{p.tech.map((x) => <li key={x} className="badge ltr-chunk">{x}</li>)}</ul>
            </div>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">{t("github")}</a>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
