"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { readConsent, writeConsent } from "@/lib/consent";

export function CookieBanner() {
  const t = useTranslations("cookies");
  const [show, setShow] = useState(false);

  useEffect(() => setShow(readConsent() === null), []);
  if (!show) return null;

  const choose = (v: "accepted" | "declined") => { writeConsent(v); setShow(false); };

  return (
    <div role="region" aria-label={t("label")}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-line bg-bg-surface p-4 shadow-lg sm:p-5">
      <p className="text-sm text-ink">
        {t("text")}{" "}
        <Link href="/privacy" className="font-semibold text-brand-secondary underline">{t("policy")}</Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={() => choose("accepted")}>{t("accept")}</button>
        <button type="button" className="btn btn-outline" onClick={() => choose("declined")}>{t("decline")}</button>
      </div>
    </div>
  );
}
