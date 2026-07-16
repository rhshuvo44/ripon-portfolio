"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, X, Loader2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { uploadFile } from "@/lib/upload";
import type { UploadType } from "@/lib/cloudinary";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  className?: string;
  type?: UploadType;
  accept?: string;
}

const FILE_TYPE_MAP: Record<string, string> = {
  avatar: "image/*",
  project: "image/*",
  certification: "image/*",
  testimonial: "image/*",
  blog: "image/*",
  resume: ".pdf",
  general: "image/*,.pdf",
};

export function ImageUpload({
  value,
  onChange,
  className,
  type = "general",
  accept,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value || "");
  const inputRef = useRef<HTMLInputElement>(null);

  const resolvedAccept = accept || FILE_TYPE_MAP[type] || "image/*";

  const isPDF = preview.match(/\.pdf$/i);

  async function handleFile(file: File) {
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadFile({ type, file });
      setPreview(url);
      onChange(url);
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function remove() {
    setPreview("");
    onChange("");
  }

  return (
    <div className={cn("space-y-2", className)}>
      {preview ? (
        <div className="relative rounded-lg overflow-hidden border border-border group">
          {isPDF ? (
            <div className="w-full h-40 flex flex-col items-center justify-center gap-2 bg-muted/30">
              <FileText className="h-10 w-10 text-signal-500" />
              <span className="text-sm text-muted-foreground truncate max-w-[80%]">
                {preview.split("/").pop()}
              </span>
            </div>
          ) : (
            <Image
              src={preview}
              alt="Preview"
              width={400}
              height={160}
              className="w-full h-40 object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => inputRef.current?.click()}
            >
              Change
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={remove}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-border rounded-lg h-40 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-signal-500/50 transition-colors bg-muted/20"
        >
          {uploading ? (
            <>
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {type === "resume" ? "Drop a PDF or click to browse" : "Drop an image or click to browse"}
              </span>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={resolvedAccept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
