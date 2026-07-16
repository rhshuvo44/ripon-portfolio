import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { certificationService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { ok, unauthorized } from "@/lib/api-utils";
import { updateCertificationSchema } from "@/validators";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const item = await certificationService.findById(id);
    return ok(item);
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
    const data = updateCertificationSchema.parse(body);
    const item = await certificationService.update(id, data);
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
    await certificationService.remove(id);
    return ok({ message: "Deleted" });
  } catch (e) {
    return handleError(e);
  }
}
