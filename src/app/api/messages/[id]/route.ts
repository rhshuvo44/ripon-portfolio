import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { contactMessageService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { ok, unauthorized } from "@/lib/api-utils";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    const body = await request.json();
    const item = await contactMessageService.update(id, body);
    return ok(item);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    await contactMessageService.remove(id);
    return ok({ message: "Deleted" });
  } catch (e) {
    return handleError(e);
  }
}
