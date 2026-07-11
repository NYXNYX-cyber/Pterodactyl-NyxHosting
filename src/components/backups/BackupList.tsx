"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

interface BackupEntry {
  uuid: string;
  name: string;
  is_successful: boolean;
  is_locked: boolean;
  bytes: number;
  checksum: string | null;
  completed_at: string | null;
  created_at: string;
}

function formatSize(bytes: number): string {
  if (bytes === 0) return "\u2014";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

interface BackupListProps {
  serverId: string;
}

export function BackupList({ serverId }: BackupListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [ignored, setIgnored] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery<{ data: { object: string; attributes: BackupEntry }[] }>({
    queryKey: ["backups", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/backups`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    refetchInterval: 5000,
  });

  const backups = data?.data || [];
  const hasInProgress = backups.some((b) => b.attributes.completed_at === null);

  if (hasInProgress) {
    // still refetching
  }

  const handleCreate = async () => {
    setCreating(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/backups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || undefined, ignored: ignored || undefined, is_locked: isLocked }),
      });
      if (!res.ok) throw new Error("Failed");
      setShowCreate(false);
      setName("");
      setIgnored("");
      setIsLocked(false);
      qc.invalidateQueries({ queryKey: ["backups", serverId] });
    } catch {
      // ignored
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (backupId: string) => {
    setDeletingId(backupId);
    try {
      const res = await fetch(`/api/servers/${serverId}/backups/${backupId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      qc.invalidateQueries({ queryKey: ["backups", serverId] });
    } catch {
      // ignored
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = async (backupId: string) => {
    try {
      const res = await fetch(`/api/servers/${serverId}/backups/${backupId}/download`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const url = data.attributes?.url;
      if (url) window.open(url, "_blank");
    } catch {
      // ignored
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <p className="text-danger text-sm">{t("common.error")}</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-text-primary">{t("backups.title")}</h2>
        <button
          onClick={() => setShowCreate(true)}
          className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t("backups.create")}
        </button>
      </div>

      {backups.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl flex flex-col items-center justify-center py-16 gap-3">
          <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          <p className="text-text-muted text-sm">{t("backups.empty")}</p>
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
                <th className="py-2 px-4 font-medium">{t("backups.name")}</th>
                <th className="py-2 px-4 font-medium text-right">{t("backups.size")}</th>
                <th className="py-2 px-4 font-medium hidden sm:table-cell">{t("backups.status")}</th>
                <th className="py-2 px-4 font-medium hidden md:table-cell">{t("files.modified")}</th>
                <th className="py-2 px-4 font-medium text-right w-12" />
              </tr>
            </thead>
            <tbody>
              {backups.map((b) => {
                const attrs = b.attributes;
                const inProgress = attrs.completed_at === null;
                const failed = attrs.completed_at !== null && !attrs.is_successful;
                return (
                  <tr key={attrs.uuid} className="border-b border-border hover:bg-surface-alt/50 transition-colors">
                    <td className="py-2 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-text-primary">{attrs.name}</span>
                        {attrs.is_locked && (
                          <svg className="w-3 h-3 text-text-muted shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                          </svg>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-4 text-sm text-text-muted text-right">
                      {inProgress ? "\u2014" : formatSize(attrs.bytes)}
                    </td>
                    <td className="py-2 px-4 hidden sm:table-cell">
                      {inProgress ? (
                        <span className="inline-flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          <div className="w-2 h-2 border border-primary border-t-transparent rounded-full animate-spin" />
                          {t("backups.inProgress")}
                        </span>
                      ) : failed ? (
                        <span className="inline-flex text-xs text-danger bg-danger/10 px-2 py-0.5 rounded-full">
                          {t("backups.failed")}
                        </span>
                      ) : (
                        <span className="inline-flex text-xs text-success bg-success/10 px-2 py-0.5 rounded-full">
                          {t("backups.completed")}
                        </span>
                      )}
                    </td>
                    <td className="py-2 px-4 text-sm text-text-muted hidden md:table-cell">
                      {attrs.created_at ? formatDate(attrs.created_at) : "\u2014"}
                    </td>
                    <td className="py-2 px-4 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        {!inProgress && attrs.is_successful && (
                          <button
                            onClick={() => handleDownload(attrs.uuid)}
                            className="p-1.5 rounded hover:bg-surface-alt text-text-muted hover:text-text-primary transition-colors"
                            title={t("backups.download")}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(attrs.uuid)}
                          disabled={attrs.is_locked || deletingId === attrs.uuid}
                          className="p-1.5 rounded hover:bg-danger/10 text-text-muted hover:text-danger disabled:opacity-30 transition-colors"
                          title={attrs.is_locked ? t("backups.lockedDescription") : t("backups.delete")}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowCreate(false)}>
          <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-text-primary mb-4">{t("backups.create")}</h3>
            <label className="block text-xs text-text-muted mb-1">{t("backups.name")}</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Pre-maintenance backup"
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-3"
            />
            <label className="block text-xs text-text-muted mb-1">{t("backups.ignoredFiles")}</label>
            <textarea
              value={ignored}
              onChange={(e) => setIgnored(e.target.value)}
              placeholder={"*.log\ncache/*"}
              rows={3}
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-3 resize-none font-mono"
            />
            <label className="flex items-center gap-2 mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={isLocked}
                onChange={(e) => setIsLocked(e.target.checked)}
                className="rounded bg-background border-border"
              />
              <span className="text-sm text-text-muted">{t("backups.locked")}</span>
            </label>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowCreate(false)}
                className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
              >
                {t("common.cancel")}
              </button>
              <button
                onClick={handleCreate}
                disabled={creating}
                className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                {creating ? t("common.loading") : t("backups.create")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
