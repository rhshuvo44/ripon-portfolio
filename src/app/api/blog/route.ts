import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { blogService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createBlogSchema } from "@/validators";

export async function GET(request: NextRequest) {
  try {
    const params = parseQueryParams(request.nextUrl.searchParams);
    const result = await blogService.findAllPaginated(params);
    return ok(result);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const body = await request.json();
    const data = createBlogSchema.parse(body);
    const blog = await blogService.create(data);
    return created(blog);
  } catch (e) {
    return handleError(e);
  }
}
