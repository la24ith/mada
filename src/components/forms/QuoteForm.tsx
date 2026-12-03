"use client";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { budgets, quoteSchema, serviceTypes, type QuoteInput } from "@/lib/schemas";
import { Field, Honeypot } from "./Field";
import { Turnstile } from "./Turnstile";
import { ErrorBox, SuccessBox } from "./StatusMessage";
import { useFormSubmit } from "./useFormSubmit";

export type ServiceOption = { slug: string; title: string };

export function QuoteForm({ services, defaultService }: { services: ServiceOption[]; defaultService?: string }) {
  const t = useTranslations("forms");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);
  const { status, errorCode, submit } = useFormSubmit("quote");
  const valid = (serviceTypes as readonly string[]).includes(defaultService ?? "");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    mode: "onChange",
    defaultValues: {
      name: "", company: "", email: "", description: "", website: "",
      service: valid ? (defaultService as QuoteInput["service"]) : undefined,
      budget: undefined,
    },
  });
  const len = watch("description")?.length ?? 0;

  if (status === "success") return <SuccessBox />;

  const f = (n: keyof QuoteInput) => ({
    id: `quote-${n}`,
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": `quote-${n}-error`,
  });

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit({ ...v, turnstileToken: token }))} className="relative space-y-5">
      <p className="text-sm text-ink-soft">{t("required_hint")}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="quote-name" label={t("name")} error={errors.name?.message}>
          <input className="input" autoComplete="name" {...f("name")} {...register("name")} />
        </Field>
        <Field id="quote-company" label={t("company")} error={errors.company?.message}>
          <input className="input" autoComplete="organization" {...f("company")} {...register("company")} />
        </Field>
      </div>
      <Field id="quote-email" label={t("email")} error={errors.email?.message}>
        <input className="input" type="email" inputMode="email" autoComplete="email" dir="ltr" {...f("email")} {...register("email")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="quote-service" label={t("service")} error={errors.service?.message}>
          <select className="input" defaultValue={valid ? defaultService : ""} {...f("service")} {...register("service")}>
            <option value="" disabled>{t("choose")}</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            <option value="other">{t("serviceOther")}</option>
          </select>
        </Field>
        <Field id="quote-budget" label={t("budget")} error={errors.budget?.message}>
          <select className="input" defaultValue="" {...f("budget")} {...register("budget")}>
            <option value="" disabled>{t("choose")}</option>
            {budgets.map((b) => <option key={b} value={b}>{t(`budgets.${b}` as never)}</option>)}
          </select>
        </Field>
      </div>
      <Field id="quote-description" label={t("description")} error={errors.description?.message}
        hint={<span className={len > 2000 ? "text-danger" : "text-ink-soft"}>{t("characters", { n: len, max: 2000 })}</span>}>
        <textarea className="input min-h-[170px]" {...f("description")} {...register("description")} />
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
