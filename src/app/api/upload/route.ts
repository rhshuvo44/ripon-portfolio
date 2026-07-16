import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { unauthorized, ok, badRequest } from "@/lib/api-utils";
import {
  isCloudinaryConfigured,
  uploadImage,
  uploadPDF,
  uploadFile,
  UPLOAD_FOLDERS,
} from "@/lib/cloudinary";
import type { UploadType } from "@/lib/cloudinary";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const type = (formData.get("type") as UploadType) || "general";

    if (!file) return badRequest("No file provided");

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const folder = UPLOAD_FOLDERS[type] || UPLOAD_FOLDERS.general;

    if (isCloudinaryConfigured()) {
      const isPDF = file.type === "application/pdf" || file.name.endsWith(".pdf");

      let url: string;
      if (isPDF) {
        url = await uploadPDF(buffer, folder);
      } else if (file.type.startsWith("image/")) {
        url = await uploadImage(buffer, folder);
      } else {
        url = await uploadFile(buffer, folder);
      }

      return ok({ url });
    }

    const ext = file.name.split(".").pop() || "bin";
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), buffer);

    return ok({ url: `/uploads/${filename}` });
  } catch {
    return badRequest("Upload failed");
  }
}
