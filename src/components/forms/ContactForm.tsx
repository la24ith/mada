"use client";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { contactSchema, type ContactInput } from "@/lib/schemas";
import { Field, Honeypot } from "./Field";
import { Turnstile } from "./Turnstile";
import { ErrorBox, SuccessBox } from "./StatusMessage";
import { useFormSubmit } from "./useFormSubmit";

export function ContactForm() {
  const t = useTranslations("forms");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);
  const { status, errorCode, submit } = useFormSubmit("contact");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "", website: "" },
  });
  const len = watch("message")?.length ?? 0;

  if (status === "success") return <SuccessBox />;

  const field = (n: keyof ContactInput) => ({
    id: `contact-${n}`,
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": `contact-${n}-error`,
  });

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit({ ...v, turnstileToken: token }))} className="relative space-y-5">
      <p className="text-sm text-ink-soft">{t("required_hint")}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label={t("name")} error={errors.name?.message}>
          <input className="input" autoComplete="name" {...field("name")} {...register("name")} />
        </Field>
        <Field id="contact-email" label={t("email")} error={errors.email?.message}>
          <input className="input" type="email" inputMode="email" autoComplete="email" dir="ltr" {...field("email")} {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-phone" label={t("phoneOptional")} error={errors.phone?.message}>
          <input className="input" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" {...field("phone")} {...register("phone")} />
        </Field>
        <Field id="contact-subject" label={t("subject")} error={errors.subject?.message}>
          <input className="input" {...field("subject")} {...register("subject")} />
        </Field>
      </div>
      <Field id="contact-message" label={t("message")} error={errors.message?.message}
        hint={<span className={len > 1000 ? "text-danger" : "text-ink-soft"}>{t("characters", { n: len, max: 1000 })}</span>}>
        <textarea className="input min-h-[150px]" {...field("message")} {...register("message")} />
      </Field>
      <Honeypot register={() => register("website")} />
      <Turnstile onToken={onToken} />
      <ErrorBox status={status} code={errorCode} />
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
