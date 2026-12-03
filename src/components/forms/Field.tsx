"use client";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

export function Field({
  id, label, error, children, hint,
}: { id: string; label: string; error?: string; children: ReactNode; hint?: ReactNode }) {
  const t = useTranslations("forms.errors");
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {children}
      <div className="mt-1 flex items-start justify-between gap-3 text-sm">
        <p id={`${id}-error`} role={error ? "alert" : undefined} className="text-danger">
          {error ? t(error as never) : ""}
        </p>
        {hint}
      </div>
    </div>
  );
}

/** حقل مخفي للروبوتات (Honeypot) — لا يراه الزائر ولا قارئ الشاشة */
export function Honeypot({ register }: { register: () => object }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" {...register()} />
      </label>
    </div>
  );
}
