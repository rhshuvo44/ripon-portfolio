import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { unauthorized, ok } from "@/lib/api-utils";
import { handleError } from "@/lib/error-handler";

export async function GET(_request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const [projects, skills, services, blogs, testimonials, messages] =
      await Promise.all([
        prisma.project.count(),
        prisma.skill.count(),
        prisma.service.count(),
        prisma.blog.count(),
        prisma.testimonial.count(),
        prisma.contactMessage.count(),
      ]);

    const unreadMessages = await prisma.contactMessage.count({
      where: { read: false },
    });
    const publishedBlogs = await prisma.blog.count({
      where: { published: true },
    });
    const featuredProjects = await prisma.project.count({
      where: { featured: true },
    });

    return ok({
      projects,
      skills,
      services,
      blogs,
      publishedBlogs,
      testimonials,
      messages,
      unreadMessages,
      featuredProjects,
    });
  } catch (e) {
    return handleError(e);
  }
}
