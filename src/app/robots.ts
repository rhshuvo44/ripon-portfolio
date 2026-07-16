import { prisma } from "@/lib/prisma";
import type { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
  let url = "http://ripon.dev.cv/";

  try {
    const siteConfigDoc = await prisma.siteSetting.findUnique({ where: { key: "site_config" } });
    const siteConfig = siteConfigDoc?.value as Record<string, any> | null;
    if (siteConfig?.url) {
      url = siteConfig.url;
    }
  } catch {
    // DB offline — use default
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin/",
    },
    sitemap: `${url}/sitemap.xml`,
  };
}
