import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { serviceService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createServiceSchema } from "@/validators";

export async function GET(request: NextRequest) {
  try {
    const params = parseQueryParams(request.nextUrl.searchParams);
    const result = await serviceService.findAllPaginated(params);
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
    const data = createServiceSchema.parse(body);
    const service = await serviceService.create(data);
    return created(service);
  } catch (e) {
    return handleError(e);
  }
}
