import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { company, whatsappUrl } from "@/lib/site";

export async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const nl = await getTranslations("newsletter");
  const pr = await getTranslations("privacy");
  const m = await getTranslations("meta");
  const c = await getTranslations("contact");
  const tr = await getTranslations("terms");
  const links = [
    ["/about", "about"], ["/services", "services"], ["/projects", "projects"], ["/blog", "blog"],
    ["/careers", "careers"], ["/faq", "faq"],
  ] as const;

  return (
    <footer className="border-t border-line bg-bg-secondary">
      <div className="container-page grid gap-8 py-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo className="text-ink" />
          <p className="mt-3 text-sm text-ink-soft">{t("about")}</p>
        </div>
        <nav aria-label={t("links")}>
          <h2 className="mb-3 text-base text-ink">{t("links")}</h2>
          <ul className="space-y-2 text-sm">
            {links.map(([href, key]) => (
              <li key={key}><Link href={href} className="text-ink-soft hover:text-brand-secondary hover:underline">{n(key)}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base text-ink">{t("contact")}</h2>
          <ul className="space-y-2 text-sm text-ink-soft">
            <li><Link href="/contact" className="hover:text-brand-secondary hover:underline">{n("contact")}</Link></li>
            <li><a href={`mailto:${company.email}`} className="ltr-chunk hover:text-brand-secondary hover:underline">{company.email}</a></li>
            <li><a href={`tel:+${company.phoneDigits}`} className="ltr-chunk hover:text-brand-secondary hover:underline">{company.phone}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-brand-secondary hover:underline">{c("whatsapp")}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-1 text-base text-ink">{nl("title")}</h2>
          <p className="mb-3 text-sm text-ink-soft">{nl("text")}</p>
          <NewsletterForm idPrefix="footer-nl" />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-sm text-ink-soft sm:flex-row">
          <p>© {new Date().getFullYear()} {m("siteName")}. {t("rights")}</p>
          <ul className="flex gap-4">
            <li><Link href="/privacy" className="hover:underline">{pr("title")}</Link></li>
            <li><Link href="/terms" className="hover:underline">{tr("title")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
