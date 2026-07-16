import type { UploadType } from "@/lib/cloudinary";

export interface UploadOptions {
  type: UploadType;
  file: File;
}

export interface UploadResult {
  url: string;
}

export async function uploadFile(options: UploadOptions): Promise<UploadResult> {
  const { type, file } = options;
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Upload failed" }));
    throw new Error(error.error || "Upload failed");
  }

  return res.json();
}
