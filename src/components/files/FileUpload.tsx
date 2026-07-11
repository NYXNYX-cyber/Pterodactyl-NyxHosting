"use client";

import { useState, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";

interface FileUploadProps {
  serverId: string;
  directory: string;
  onUploaded: () => void;
  disabled?: boolean;
}

export function FileUpload({ serverId, directory, onUploaded, disabled }: FileUploadProps) {
  const t = useTranslations();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("directory", directory);

      const res = await fetch(`/api/servers/${serverId}/files/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Upload failed" }));
        throw new Error(err.error || "Upload failed");
      }

      onUploaded();
    } catch {
      // error handled by parent via toast
    } finally {
      setUploading(false);
    }
  }, [serverId, directory, onUploaded]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleUpload(file);
      e.target.value = "";
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled || uploading}
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled || uploading}
        className="px-3 py-1.5 bg-surface-alt border border-border text-sm text-text-primary rounded-lg hover:bg-surface-alt/80 disabled:opacity-50 transition-colors flex items-center gap-1.5"
      >
        {uploading ? (
          <>
            <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            {t("common.loading")}
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            {t("files.upload")}
          </>
        )}
      </button>
    </>
  );
}
