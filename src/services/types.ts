export type Locale = "ar" | "en";
export type L10n = { ar: string; en: string };

export type Faq = { q: L10n; a: L10n };

export type Service = {
  slug: string;
  icon: "system" | "app" | "ai" | "automation" | "consulting";
  title: L10n;
  summary: L10n;
  description: L10n;
  features: L10n[];
  tech: string[];
  faqs: Faq[];
};

export type Project = {
  slug: string;
  serviceSlug: string;
  title: L10n;
  sector: L10n;
  summary: L10n;
  challenge: L10n;
  solution: L10n;
  results: L10n[];
  tech: string[];
  year: number;
};

export type PostBlock =
  | { type: "h2"; text: L10n }
  | { type: "p"; text: L10n }
  | { type: "ul"; items: L10n[] };

export type PostCategory = "ai" | "software" | "automation" | "business";

export type Post = {
  slug: string;
  title: L10n;
  excerpt: L10n;
  category: PostCategory;
  tags: string[];
  date: string;
  blocks: PostBlock[];
};

export type PostWithMeta = Post & { readingMinutes: number };

export type Job = {
  slug: string;
  title: L10n;
  department: L10n;
  type: L10n;
  location: L10n;
  summary: L10n;
  responsibilities: L10n[];
  requirements: L10n[];
  postedAt: string;
};

export type TeamMember = { id: string; role: L10n; bio: L10n };
export type TimelineItem = { year: string; title: L10n; text: L10n };
export type Testimonial = { id: string; text: L10n; author: L10n };

export type FormType = "contact" | "quote" | "job" | "newsletter";
export type SubmitResult = { ok: boolean; code?: string };

export type PostQuery = {
  page?: number;
  q?: string;
  category?: string;
  tag?: string;
  pageSize?: number;
};
export type PostPage = { items: PostWithMeta[]; total: number; page: number; pages: number };

/** العقد الذي تنفّذه البيانات المحلية الآن، وواجهة ASP.NET لاحقاً (REQ-24). */
export interface ContentApi {
  getServices(): Promise<Service[]>;
  getService(slug: string): Promise<Service | null>;
  getProjects(serviceSlug?: string): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getPosts(query?: PostQuery): Promise<PostPage>;
  getPost(slug: string): Promise<PostWithMeta | null>;
  getRelatedPosts(slug: string, limit?: number): Promise<PostWithMeta[]>;
  getJobs(): Promise<Job[]>;
  getJob(slug: string): Promise<Job | null>;
  getTeam(): Promise<TeamMember[]>;
  getTimeline(): Promise<TimelineItem[]>;
  getTestimonials(): Promise<Testimonial[]>;
  getGeneralFaqs(): Promise<Faq[]>;
  submitForm(type: FormType, payload: Record<string, unknown>): Promise<SubmitResult>;
}
