import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { skillService } from "@/services";
import { prisma } from "@/lib/prisma";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createSkillSchema } from "@/validators";

export async function GET(request: NextRequest) {
  try {
    const params = parseQueryParams(request.nextUrl.searchParams);

    const onlyCategories = request.nextUrl.searchParams.get("only") === "categories";
    if (onlyCategories) {
      const skills = await prisma.skill.findMany({
        select: { category: true },
        distinct: ["category"],
      });
      return ok(skills.map((s) => s.category));
    }

    const result = await skillService.findAllPaginated(params);
    const categories = await prisma.skill.findMany({
      select: { category: true },
      distinct: ["category"],
    });
    return ok({ ...result, categories: categories.map((s) => s.category) });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const body = await request.json();
    const data = createSkillSchema.parse(body);
    const skill = await skillService.create(data);
    return created(skill);
  } catch (e) {
    return handleError(e);
  }
}
