import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { company, whatsappUrl } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return buildMetadata({ locale, path: "/contact", title: t("title"), description: t("intro") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  return (
    <>
      <PageHeader locale={locale} title={t("title")} intro={t("intro")} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="card lg:col-span-2"><ContactForm /></div>
          <aside className="card h-fit space-y-4">
            <h2 className="text-lg">{t("infoTitle")}</h2>
            <div><p className="text-sm text-ink-soft">{t("email")}</p><a href={`mailto:${company.email}`} className="ltr-chunk font-semibold hover:underline">{company.email}</a></div>
            <div><p className="text-sm text-ink-soft">{t("phone")}</p><a href={`tel:+${company.phoneDigits}`} className="ltr-chunk font-semibold hover:underline">{company.phone}</a></div>
            <div>
              <p className="text-sm text-ink-soft">{t("whatsapp")}</p>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn mt-1 bg-[#25d366] text-white hover:bg-[#1ebe5a]">{t("whatsappCta")}</a>
            </div>
            <div><p className="text-sm text-ink-soft">{t("hours")}</p><p className="font-semibold">{t("hoursValue")}</p></div>
          </aside>
        </div>
      </Section>
    </>
  );
}
