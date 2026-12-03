"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  const n = useTranslations("notFound");
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-7xl font-bold text-brand-gold" aria-hidden="true">500</p>
      <h1 className="mt-4 text-3xl">{t("title")}</h1>
      <p className="mt-2 text-ink-soft">{t("text")}</p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">{t("retry")}</button>
        <Link href="/" className="btn btn-outline">{n("home")}</Link>
      </div>
    </section>
  );
}
