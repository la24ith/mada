"use client";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { newsletterSchema, type NewsletterInput } from "@/lib/schemas";
import { Honeypot } from "./Field";
import { Turnstile } from "./Turnstile";
import { ErrorBox } from "./StatusMessage";
import { useFormSubmit } from "./useFormSubmit";

export function NewsletterForm({ idPrefix = "nl" }: { idPrefix?: string }) {
  const t = useTranslations("newsletter");
  const tf = useTranslations("forms");
  const te = useTranslations("forms.errors");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);
  const { status, errorCode, submit } = useFormSubmit("newsletter");
  const { register, handleSubmit, formState: { errors } } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    mode: "onChange",
    defaultValues: { email: "", website: "" },
  });

  if (status === "success") return <p role="status" className="font-medium">{t("success")}</p>;

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit({ ...v, turnstileToken: token }))} className="relative">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${idPrefix}-email`} className="sr-only">{tf("email")}</label>
        <input id={`${idPrefix}-email`} type="email" inputMode="email" dir="ltr" autoComplete="email"
          placeholder={t("placeholder")} className="input flex-1"
          aria-invalid={errors.email ? true : undefined} aria-describedby={`${idPrefix}-error`} {...register("email")} />
        <button type="submit" className="btn btn-gold" disabled={status === "sending"}>
          {status === "sending" ? tf("sending") : t("button")}
        </button>
      </div>
      <p id={`${idPrefix}-error`} role={errors.email ? "alert" : undefined} className="mt-1 min-h-[1.25rem] text-sm text-danger">
        {errors.email?.message ? te(errors.email.message as never) : ""}
      </p>
      <Honeypot register={() => register("website")} />
      <Turnstile onToken={onToken} />
      <ErrorBox status={status} code={errorCode} />
    </form>
  );
}
