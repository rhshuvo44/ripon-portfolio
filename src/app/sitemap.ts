import { prisma } from "@/lib/prisma";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let url = "http://ripon.dev.cv/";

  try {
    const siteConfigDoc = await prisma.siteSetting.findUnique({ where: { key: "site_config" } });
    const siteConfig = siteConfigDoc?.value as Record<string, any> | null;
    if (siteConfig?.url) {
      url = siteConfig.url;
    }
  } catch {
    // DB offline — use default, return static routes only
  }

  const entries: MetadataRoute.Sitemap = [
    {
      url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  try {
    const [projects, blogs, certifications] = await Promise.all([
      prisma.project.findMany({ orderBy: { updatedAt: "desc" } }),
      prisma.blog.findMany({ where: { published: true }, orderBy: { updatedAt: "desc" } }),
      prisma.certification.findMany({ orderBy: { updatedAt: "desc" } }),
    ]);

    for (const project of projects) {
      entries.push({
        url: `${url}/projects/${encodeURIComponent(project.title)}`,
        lastModified: project.updatedAt || new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    for (const blog of blogs) {
      entries.push({
        url: `${url}/blog/${blog.slug}`,
        lastModified: blog.updatedAt || new Date(),
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }

    for (const cert of certifications) {
      entries.push({
        url: `${url}/certifications/${encodeURIComponent(cert.title)}`,
        lastModified: cert.updatedAt || new Date(),
        changeFrequency: "yearly",
        priority: 0.3,
      });
    }
  } catch {
    // DB offline — static routes only
  }

  return entries;
}
