import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { contactMessageService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { parseQueryParams } from "@/lib/query-params";
import { ok, created, unauthorized } from "@/lib/api-utils";
import { createContactMessageSchema } from "@/validators";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const params = parseQueryParams(request.nextUrl.searchParams);
    const result = await contactMessageService.findAllPaginated(params);
    return ok(result);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = createContactMessageSchema.parse(body);
    const msg = await contactMessageService.create(data);
    return created(msg);
  } catch (e) {
    return handleError(e);
  }
}
