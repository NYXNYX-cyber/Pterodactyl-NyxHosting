"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

interface CreateDatabaseModalProps {
  onClose: () => void;
  onCreated: () => void;
  serverId: string;
}

export function CreateDatabaseModal({ onClose, onCreated, serverId }: CreateDatabaseModalProps) {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [remote, setRemote] = useState("%");
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/databases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ database: name.trim(), remote }),
      });
      if (!res.ok) throw new Error("Failed");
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
        <h3 className="text-base font-semibold text-text-primary mb-4">{t("databases.create")}</h3>
        <label className="block text-xs text-text-muted mb-1">{t("databases.name")}</label>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleCreate(); }}
          placeholder="my_database"
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-3"
        />
        <label className="block text-xs text-text-muted mb-1">{t("databases.remote")}</label>
        <select
          value={remote}
          onChange={(e) => setRemote(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary mb-4"
        >
          <option value="%">% (Any Host)</option>
          <option value="127.0.0.1">127.0.0.1 (Local)</option>
          <option value="10.10.%">10.10.% (VPS Network)</option>
        </select>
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
            {creating ? t("common.loading") : t("databases.create")}
          </button>
        </div>
      </div>
    </div>
  );
}
