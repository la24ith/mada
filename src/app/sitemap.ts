import type { MetadataRoute } from "next";
import { api } from "@/services";
import { locales, siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, posts, jobs] = await Promise.all([
    api.getServices(), api.getProjects(), api.getPosts({ pageSize: 1000 }), api.getJobs(),
  ]);
  const paths: { path: string; lastModified?: string; priority: number }[] = [
    { path: "", priority: 1 },
    ...["/about", "/services", "/projects", "/blog", "/careers", "/contact", "/quote", "/faq", "/privacy", "/terms"].map((p) => ({ path: p, priority: 0.7 })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.6 })),
    ...posts.items.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
    ...jobs.map((j) => ({ path: `/careers/${j.slug}`, lastModified: j.postedAt, priority: 0.5 })),
  ];
  return paths.flatMap(({ path, lastModified, priority }) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${path}`,
      lastModified: lastModified ? new Date(lastModified) : undefined,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${path}`])) },
    })),
  );
}
