import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { certificationService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createCertificationSchema } from "@/validators";

export async function GET(request: NextRequest) {
  try {
    const params = parseQueryParams(request.nextUrl.searchParams);
    const result = await certificationService.findAllPaginated(params);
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
    const data = createCertificationSchema.parse(body);
    const item = await certificationService.create(data);
    return created(item);
  } catch (e) {
    return handleError(e);
  }
}
