"use client";
import { useTranslations } from "next-intl";
import { CheckIcon } from "@/components/ui/Icons";
import type { Status } from "./useFormSubmit";

export function SuccessBox({ text }: { text?: string }) {
  const t = useTranslations("forms");
  return (
    <div role="status" className="card flex items-start gap-3 border-success">
      <span className="mt-1 text-success"><CheckIcon /></span>
      <p className="font-medium text-ink">{text ?? t("success")}</p>
    </div>
  );
}

export function ErrorBox({ status, code }: { status: Status; code: string | null }) {
  const t = useTranslations("forms");
  if (status !== "error") return null;
  const msg = code === "rate_limited" ? t("rateLimited") : code === "captcha" ? t("captchaFailed") : t("failure");
  return <p role="alert" className="rounded-xl border border-danger bg-bg-surface p-3 text-sm text-danger">{msg}</p>;
}
