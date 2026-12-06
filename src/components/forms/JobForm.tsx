"use client";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { jobSchema, type JobInput } from "@/lib/schemas";
import { Field, Honeypot } from "./Field";
import { Turnstile } from "./Turnstile";
import { ErrorBox, SuccessBox } from "./StatusMessage";
import { useFormSubmit } from "./useFormSubmit";

export function JobForm({ jobSlug }: { jobSlug: string }) {
  const t = useTranslations("forms");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);
  const { status, errorCode, submit } = useFormSubmit("job");
  const { register, handleSubmit, formState: { errors } } = useForm<JobInput>({
    resolver: zodResolver(jobSchema),
    mode: "onChange",
    defaultValues: { jobSlug, name: "", email: "", phone: "", portfolioUrl: "", cvUrl: "", website: "" },
  });

  if (status === "success") return <SuccessBox />;

  const f = (n: keyof JobInput) => ({
    id: `job-${n}`,
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": `job-${n}-error`,
  });

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit({ ...v, turnstileToken: token }))} className="relative space-y-5">
      <input type="hidden" {...register("jobSlug")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="job-name" label={t("name")} error={errors.name?.message}>
          <input className="input" autoComplete="name" {...f("name")} {...register("name")} />
        </Field>
        <Field id="job-email" label={t("email")} error={errors.email?.message}>
          <input className="input" type="email" inputMode="email" autoComplete="email" dir="ltr" {...f("email")} {...register("email")} />
        </Field>
      </div>
      <Field id="job-phone" label={t("phone")} error={errors.phone?.message}>
        <input className="input" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" {...f("phone")} {...register("phone")} />
      </Field>
      <Field id="job-portfolioUrl" label={t("portfolioUrl")} error={errors.portfolioUrl?.message}>
        <input className="input" type="url" inputMode="url" dir="ltr" placeholder="https://" {...f("portfolioUrl")} {...register("portfolioUrl")} />
      </Field>
      <Field id="job-cvUrl" label={t("cvUrl")} error={errors.cvUrl?.message}>
        <input className="input" type="url" inputMode="url" dir="ltr" placeholder="https://" {...f("cvUrl")} {...register("cvUrl")} />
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
