import { z } from "zod";

/** رسائل الخطأ رموز تُترجم في الواجهة عبر forms.errors.* — وتُستخدم نفسها في الخادم (NFR-11). */
const name = z.string().trim().min(2, "min2").max(100, "max");
const email = z.string().trim().min(1, "required").email("email").max(200, "max");
const phoneOptional = z
  .string()
  .trim()
  .max(30, "max")
  .regex(/^[+\d\s()-]*$/, "phone")
  .optional()
  .or(z.literal(""));
const urlOptional = z.string().trim().url("url").max(300, "max").optional().or(z.literal(""));

const guard = {
  /** Honeypot: يجب أن يبقى فارغاً */
  website: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
};

export const budgets = ["lt5k", "5k-15k", "15k-50k", "gt50k", "unsure"] as const;
export const serviceTypes = ["systems-erp", "web-mobile", "artificial-intelligence", "automation", "tech-consulting", "other"] as const;

export const contactSchema = z.object({
  name,
  email,
  phone: phoneOptional,
  subject: z.string().trim().min(3, "min3").max(150, "max"),
  message: z.string().trim().min(10, "min10").max(1000, "max1000"),
  ...guard,
});

export const quoteSchema = z.object({
  name,
  company: z.string().trim().max(150, "max").optional().or(z.literal("")),
  email,
  service: z.enum(serviceTypes, { errorMap: () => ({ message: "required" }) }),
  budget: z.enum(budgets, { errorMap: () => ({ message: "required" }) }),
  description: z.string().trim().min(20, "min20").max(2000, "max2000"),
  ...guard,
});

export const jobSchema = z.object({
  jobSlug: z.string().min(1),
  name,
  email,
  phone: z.string().trim().min(5, "required").max(30, "max").regex(/^[+\d\s()-]*$/, "phone"),
  portfolioUrl: urlOptional,
  /** رابط للسيرة الذاتية بدلاً من الرفع في هذه المرحلة (قرار مفتوح 2.4) */
  cvUrl: z.string().trim().min(1, "required").url("url").max(300, "max"),
  ...guard,
});

export const newsletterSchema = z.object({ email, ...guard });

export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type JobInput = z.infer<typeof jobSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const schemaByType = {
  contact: contactSchema,
  quote: quoteSchema,
  job: jobSchema,
  newsletter: newsletterSchema,
} as const;
