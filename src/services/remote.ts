import type { ContentApi, PostPage } from "./types";

/**
 * تنفيذ يتصل بخادم ASP.NET لاحقاً. المسارات وأشكال الردود معرّفة في openapi.yaml.
 * العنوان يأتي من API_BASE_URL (متغير بيئة على الخادم فقط).
 */
function base(): string {
  const url = process.env.API_BASE_URL;
  if (!url) throw new Error("API_BASE_URL is not set but DATA_SOURCE=remote");
  return url.replace(/\/$/, "");
}

async function get<T>(path: string, revalidate = 300): Promise<T | null> {
  const res = await fetch(`${base()}${path}`, { next: { revalidate } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`);
  return (await res.json()) as T;
}

async function must<T>(path: string): Promise<T> {
  const r = await get<T>(path);
  if (r === null) throw new Error(`API ${path} returned 404`);
  return r;
}

export const remoteApi: ContentApi = {
  getServices: () => must("/services"),
  getService: (slug) => get(`/services/${encodeURIComponent(slug)}`),
  getProjects: (s) => must(`/projects${s ? `?service=${encodeURIComponent(s)}` : ""}`),
  getProject: (slug) => get(`/projects/${encodeURIComponent(slug)}`),
  getPosts: async (q = {}) => {
    const p = new URLSearchParams();
    Object.entries(q).forEach(([k, v]) => v !== undefined && v !== "" && p.set(k, String(v)));
    return must<PostPage>(`/posts?${p.toString()}`);
  },
  getPost: (slug) => get(`/posts/${encodeURIComponent(slug)}`),
  getRelatedPosts: (slug, limit = 3) => must(`/posts/${encodeURIComponent(slug)}/related?limit=${limit}`),
  getJobs: () => must("/jobs"),
  getJob: (slug) => get(`/jobs/${encodeURIComponent(slug)}`),
  getTeam: () => must("/team"),
  getTimeline: () => must("/timeline"),
  getTestimonials: () => must("/testimonials"),
  getGeneralFaqs: () => must("/faqs"),
  async submitForm(type, payload) {
    const res = await fetch(`${base()}/forms/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    if (res.ok) return { ok: true };
    return { ok: false, code: res.status === 429 ? "rate_limited" : "server" };
  },
};
