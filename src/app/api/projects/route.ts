import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { projectService } from "@/services";
import { prisma } from "@/lib/prisma";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createProjectSchema } from "@/validators";

export async function GET(request: NextRequest) {
  try {
    const params = parseQueryParams(request.nextUrl.searchParams);

    const onlyFilters = request.nextUrl.searchParams.get("only") === "filters";
    if (onlyFilters) {
      const projects = await prisma.project.findMany({
        select: { category: true },
      });
      const allCategories = [...new Set(projects.flatMap((p) => p.category))];
      return ok(allCategories);
    }

    const result = await projectService.findAllPaginated(params);
    const projects = await prisma.project.findMany({
      select: { category: true },
    });
    const allCategories = [...new Set(projects.flatMap((p) => p.category))];
    return ok({ ...result, categories: allCategories });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const body = await request.json();
    const data = createProjectSchema.parse(body);
    const project = await projectService.create(data);
    return created(project);
  } catch (e) {
    return handleError(e);
  }
}
