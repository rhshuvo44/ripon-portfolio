import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { projectService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { ok, unauthorized } from "@/lib/api-utils";
import { updateProjectSchema } from "@/validators";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const project = await projectService.findById(id);
    return ok(project);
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
    const data = updateProjectSchema.parse(body);
    const project = await projectService.update(id, data);
    return ok(project);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    await projectService.remove(id);
    return ok({ message: "Deleted" });
  } catch (e) {
    return handleError(e);
  }
}
