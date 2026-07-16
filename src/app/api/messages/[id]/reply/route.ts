import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { contactMessageService } from "@/services";
import { handleError } from "@/lib/error-handler";
import { replyContactMessageSchema } from "@/validators";
import { sendReply, isSmtpConfigured } from "@/lib/email";
import { ok, badRequest, unauthorized } from "@/lib/api-utils";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const { id } = await params;
    const body = await request.json();
    const { reply } = replyContactMessageSchema.parse(body);

    const msg = await contactMessageService.findById(id);

    if (isSmtpConfigured()) {
      await sendReply({
        to: msg.email,
        subject: msg.subject || "Contact",
        originalMessage: msg.message,
        replyText: reply,
      });
    }

    const updated = await contactMessageService.update(id, {
      reply,
      repliedAt: new Date(),
    });

    return ok(updated);
  } catch (e) {
    return handleError(e);
  }
}
