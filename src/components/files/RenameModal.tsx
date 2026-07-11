"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

interface RenameModalProps {
  directory: string;
  oldName: string;
  onClose: () => void;
  onRenamed: () => void;
  serverId: string;
}

export function RenameModal({ directory, oldName, onClose, onRenamed, serverId }: RenameModalProps) {
  const t = useTranslations();
  const [name, setName] = useState(oldName);
  const [renaming, setRenaming] = useState(false);

  const handleRename = async () => {
    if (!name.trim() || name === oldName) return;
    setRenaming(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/files/rename`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ root: directory, files: [{ from: oldName, to: name.trim() }] }),
      });
      if (!res.ok) throw new Error("Failed to rename");
      onRenamed();
    } catch {
      // ignored
    } finally {
      setRenaming(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold text-text-primary mb-1">{t("files.rename")}</h3>
        <p className="text-xs text-text-muted mb-4">{oldName}</p>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleRename(); }}
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
          >
            {t("common.cancel")}
          </button>
          <button
            onClick={handleRename}
            disabled={!name.trim() || name === oldName || renaming}
            className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {renaming ? t("common.loading") : t("files.rename")}
          </button>
        </div>
      </div>
    </div>
  );
}
