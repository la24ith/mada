import { generalFaqs, jobs, postsData, projects, services, team, testimonials, timeline } from "@/data/content";
import type { ContentApi, Post, PostWithMeta } from "./types";

const WORDS_PER_MINUTE = 180;

function readingMinutes(post: Post): number {
  const text = post.blocks
    .map((b) =>
      b.type === "ul"
        ? b.items.map((i) => `${i.ar} ${i.en}`).join(" ")
        : `${b.text.ar} ${b.text.en}`,
    )
    .join(" ");
  // يُحسب على نص لغة واحدة تقريباً: نقسم على اثنين لأن النصين مجمّعان
  const words = text.split(/\s+/).filter(Boolean).length / 2;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const withMeta = (p: Post): PostWithMeta => ({ ...p, readingMinutes: readingMinutes(p) });
const sortedPosts = () =>
  [...postsData].sort((a, b) => b.date.localeCompare(a.date)).map(withMeta);

function searchable(p: Post) {
  const body = p.blocks
    .map((b) => (b.type === "ul" ? b.items.map((i) => `${i.ar} ${i.en}`).join(" ") : `${b.text.ar} ${b.text.en}`))
    .join(" ");
  return `${p.title.ar} ${p.title.en} ${p.excerpt.ar} ${p.excerpt.en} ${p.tags.join(" ")} ${body}`.toLowerCase();
}

export const localApi: ContentApi = {
  async getServices() {
    return services;
  },
  async getService(slug) {
    return services.find((s) => s.slug === slug) ?? null;
  },
  async getProjects(serviceSlug) {
    return serviceSlug ? projects.filter((p) => p.serviceSlug === serviceSlug) : projects;
  },
  async getProject(slug) {
    return projects.find((p) => p.slug === slug) ?? null;
  },
  async getPosts({ page = 1, q, category, tag, pageSize = 6 } = {}) {
    let list = sortedPosts();
    if (category) list = list.filter((p) => p.category === category);
    if (tag) list = list.filter((p) => p.tags.includes(tag));
    if (q?.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter((p) => searchable(p).includes(needle));
    }
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, page), pages);
    return { items: list.slice((current - 1) * pageSize, current * pageSize), total, page: current, pages };
  },
  async getPost(slug) {
    const p = postsData.find((x) => x.slug === slug);
    return p ? withMeta(p) : null;
  },
  async getRelatedPosts(slug, limit = 3) {
    const base = postsData.find((x) => x.slug === slug);
    if (!base) return [];
    return sortedPosts()
      .filter((p) => p.slug !== slug)
      .map((p) => ({
        p,
        score: (p.category === base.category ? 2 : 0) + p.tags.filter((t) => base.tags.includes(t)).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.p);
  },
  async getJobs() {
    return jobs;
  },
  async getJob(slug) {
    return jobs.find((j) => j.slug === slug) ?? null;
  },
  async getTeam() {
    return team;
  },
  async getTimeline() {
    return timeline;
  },
  async getTestimonials() {
    return testimonials;
  },
  async getGeneralFaqs() {
    return generalFaqs;
  },
  async submitForm(type, payload) {
    // لا يوجد خادم بعد: تُسجَّل الطلبات في سجل الحاوية (stdout) فقط.
    // استبدل هذا بإرسال بريد أو بالخادم عند جاهزيته (DATA_SOURCE=remote).
    const safe = { ...payload } as Record<string, unknown>;
    delete safe.turnstileToken;
    delete safe.website;
    console.log(`[form:${type}]`, JSON.stringify({ at: new Date().toISOString(), ...safe }));
    return { ok: true };
  },
};
