import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { skillService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { ok, unauthorized } from "@/lib/api-utils";
import { updateSkillSchema } from "@/validators";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const skill = await skillService.findById(id);
    return ok(skill);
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
    const data = updateSkillSchema.parse(body);
    const skill = await skillService.update(id, data);
    return ok(skill);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    await skillService.remove(id);
    return ok({ message: "Deleted" });
  } catch (e) {
    return handleError(e);
  }
}
