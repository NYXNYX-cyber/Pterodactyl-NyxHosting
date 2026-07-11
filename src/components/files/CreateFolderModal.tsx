"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

interface CreateFolderModalProps {
  directory: string;
  onClose: () => void;
  onCreated: () => void;
  serverId: string;
}

export function CreateFolderModal({ directory, onClose, onCreated, serverId }: CreateFolderModalProps) {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/files/create-folder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ root: directory, name: name.trim() }),
      });
      if (!res.ok) throw new Error("Failed to create folder");
      onCreated();
    } catch {
      // ignored
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold text-text-primary mb-1">{t("files.createFolder")}</h3>
        <p className="text-xs text-text-muted mb-4">
          {directory}
        </p>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleCreate(); }}
          placeholder="Nama folder..."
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
            onClick={handleCreate}
            disabled={!name.trim() || creating}
            className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {creating ? t("common.loading") : t("files.create")}
          </button>
        </div>
      </div>
    </div>
  );
}
