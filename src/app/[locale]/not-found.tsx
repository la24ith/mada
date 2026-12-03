import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-7xl font-bold text-brand-gold" aria-hidden="true">404</p>
      <h1 className="mt-4 text-3xl">{t("title")}</h1>
      <p className="mt-2 text-ink-soft">{t("text")}</p>
      <Link href="/" className="btn btn-primary mt-8">{t("home")}</Link>
    </section>
  );
}
