"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

interface DeleteConfirmModalProps {
  directory: string;
  fileName: string;
  isFile: boolean;
  onClose: () => void;
  onDeleted: () => void;
  serverId: string;
}

export function DeleteConfirmModal({
  directory,
  fileName,
  isFile,
  onClose,
  onDeleted,
  serverId,
}: DeleteConfirmModalProps) {
  const t = useTranslations();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/files/delete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ root: directory, files: [fileName] }),
      });
      if (!res.ok) throw new Error("Failed to delete");
      onDeleted();
    } catch {
      // ignored
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-danger shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <h3 className="text-base font-semibold text-text-primary">{t("files.delete")}</h3>
        </div>
        <p className="text-sm text-text-muted mb-4">
          {t("files.confirmDelete", { name: fileName })}
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
          >
            {t("common.cancel")}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-3 py-1.5 bg-danger text-white text-sm rounded-lg hover:bg-danger/90 disabled:opacity-50 transition-colors"
          >
            {deleting ? t("common.loading") : t("files.delete")}
          </button>
        </div>
      </div>
    </div>
  );
}
