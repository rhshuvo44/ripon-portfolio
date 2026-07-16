import { v2 as cloudinary } from "cloudinary";

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export const UPLOAD_FOLDERS = {
  avatar: "portfolio/avatars",
  project: "portfolio/projects",
  certification: "portfolio/certifications",
  resume: "portfolio/resume",
  testimonial: "portfolio/testimonials",
  blog: "portfolio/blog",
  general: "portfolio/general",
} as const;

export type UploadType = keyof typeof UPLOAD_FOLDERS;

export function getCloudinaryConfig(): Partial<CloudinaryConfig> {
  return {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  };
}

export function isCloudinaryConfigured(): boolean {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  return !!(cloudName && apiKey && apiSecret);
}

export function configureCloudinary(): void {
  if (!cloudinary.config().cloud_name) {
    const config = getCloudinaryConfig();
    if (config.cloudName && config.apiKey && config.apiSecret) {
      cloudinary.config(config as CloudinaryConfig);
    }
  }
}

async function uploadStream(
  buffer: Buffer,
  options: {
    folder: string;
    resourceType?: "image" | "video" | "auto" | "raw";
    transformation?: Record<string, unknown>[];
  }
): Promise<string> {
  configureCloudinary();
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder,
        resource_type: options.resourceType || "auto",
        transformation: options.transformation,
      },
      (error, result) => {
        if (error) reject(new Error(error.message));
        else resolve(result!.secure_url);
      }
    );
    uploadStream.end(buffer);
  });
}

export async function uploadImage(buffer: Buffer, folder: string): Promise<string> {
  return uploadStream(buffer, {
    folder,
    resourceType: "image",
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  });
}

export async function uploadPDF(buffer: Buffer, folder: string): Promise<string> {
  return uploadStream(buffer, {
    folder,
    resourceType: "raw",
  });
}

export async function uploadFile(buffer: Buffer, folder: string): Promise<string> {
  return uploadStream(buffer, {
    folder,
    resourceType: "auto",
  });
}

export async function deleteFile(publicId: string): Promise<void> {
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId);
}

export function getPublicIdFromUrl(url: string): string | null {
  const regex = /\/v\d+\/(.+)\.\w+$/;
  const match = url.match(regex);
  return match ? match[1] : null;
}
