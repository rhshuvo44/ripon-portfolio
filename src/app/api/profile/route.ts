import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { unauthorized } from "@/lib/api-utils";
import { profileService } from "@/services";
import { ok } from "@/lib/api-utils";
import { handleError } from "@/lib/error-handler";

export async function GET() {
  try {
    const profile = await profileService.get();
    return ok(profile);
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const data = await request.json();
    const profile = await profileService.update(data);
    return ok(profile);
  } catch (e) {
    return handleError(e);
  }
}
