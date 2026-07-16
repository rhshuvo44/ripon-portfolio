import { BaseService } from "./base";
import { prisma } from "@/lib/prisma";

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

class BlogService extends BaseService {
  constructor() {
    super("blog");
  }

  async findBySlug(slug: string) {
    const doc = await this.model.findFirst({ where: { slug } });
    return doc ?? null;
  }

  async create(data: Record<string, unknown>) {
    const slug = slugify((data.title as string) || "");
    return super.create({ ...data, slug });
  }

  async update(id: string, data: Record<string, unknown>) {
    if (data.title) {
      data.slug = slugify(data.title as string);
    }
    return super.update(id, data);
  }
}

export const blogService = new BlogService();
