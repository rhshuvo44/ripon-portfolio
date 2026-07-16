import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { siteSettingService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { ok, unauthorized } from "@/lib/api-utils";
import { updateSiteSettingSchema } from "@/validators";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const setting = await siteSettingService.findById(id);
    return ok(setting);
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    const body = await request.json();
    const data = updateSiteSettingSchema.parse(body);
    const setting = await siteSettingService.update(id, data);
    return ok(setting);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    await siteSettingService.remove(id);
    return ok({ message: "Deleted" });
  } catch (e) {
    return handleError(e);
  }
}
