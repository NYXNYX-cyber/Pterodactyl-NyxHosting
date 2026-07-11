"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { PasswordCell } from "./PasswordCell";
import { CreateDatabaseModal } from "./CreateDatabaseModal";

interface DatabaseEntry {
  id: string | number;
  name: string;
  username: string;
  host: { address: string; port: number };
  remote: string;
  max_connections: number;
  relationships?: { password?: { attributes?: { password?: string } } };
}

interface DatabaseListProps {
  serverId: string;
}

export function DatabaseList({ serverId }: DatabaseListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery<{ data: { object: string; attributes: DatabaseEntry }[] }>({
    queryKey: ["databases", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/databases`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const databases = data?.data || [];

  const handleDelete = async (dbId: string) => {
    setDeletingId(dbId);
    try {
      const res = await fetch(`/api/servers/${serverId}/databases/${dbId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      qc.invalidateQueries({ queryKey: ["databases", serverId] });
    } catch {
      // ignored
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetPassword = async (dbId: string) => {
    setResettingId(dbId);
    try {
      const res = await fetch(`/api/servers/${serverId}/databases/${dbId}/reset-password`, { method: "POST" });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const pwd = data.attributes?.relationships?.password?.attributes?.password || "";
      setNewPassword(pwd);
      qc.invalidateQueries({ queryKey: ["databases", serverId] });
    } catch {
      // ignored
    } finally {
      setResettingId(null);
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

  if (databases.length === 0) {
    return (
      <>
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
          <p className="text-text-muted text-sm">{t("databases.empty")}</p>
          <button
            onClick={() => setShowCreate(true)}
            className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors"
          >
            {t("databases.create")}
          </button>
        </div>
        {showCreate && <CreateDatabaseModal serverId={serverId} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); qc.invalidateQueries({ queryKey: ["databases", serverId] }); }} />}
      </>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
            <th className="py-2 px-4 font-medium">{t("databases.name")}</th>
            <th className="py-2 px-4 font-medium hidden sm:table-cell">{t("databases.host")}</th>
            <th className="py-2 px-4 font-medium hidden sm:table-cell">{t("databases.username")}</th>
            <th className="py-2 px-4 font-medium">{t("databases.password")}</th>
            <th className="py-2 px-4 font-medium text-right w-12" />
          </tr>
        </thead>
        <tbody>
          {databases.map((db) => {
            const attrs = db.attributes;
            const pwd = attrs.relationships?.password?.attributes?.password || "";
            return (
              <tr key={attrs.id} className="border-b border-border hover:bg-surface-alt/50 transition-colors">
                <td className="py-2 px-4 text-sm text-text-primary font-mono">{attrs.name}</td>
                <td className="py-2 px-4 text-sm text-text-muted hidden sm:table-cell font-mono">{attrs.host?.address}:{attrs.host?.port}</td>
                <td className="py-2 px-4 text-sm text-text-muted hidden sm:table-cell font-mono">{attrs.username}</td>
                <td className="py-2 px-4">
                  <PasswordCell password={pwd} />
                </td>
                <td className="py-2 px-4 text-right relative">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleResetPassword(String(attrs.id))}
                      disabled={resettingId === String(attrs.id)}
                      className="p-1.5 rounded hover:bg-surface-alt text-text-muted hover:text-text-primary disabled:opacity-50 transition-colors"
                      title={t("databases.resetPassword")}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(String(attrs.id))}
                      disabled={deletingId === String(attrs.id)}
                      className="p-1.5 rounded hover:bg-danger/10 text-text-muted hover:text-danger disabled:opacity-50 transition-colors"
                      title={t("databases.delete")}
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
      {newPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setNewPassword(null)}>
          <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-text-primary mb-2">{t("databases.resetPassword")}</h3>
            <p className="text-sm text-text-muted mb-3">{t("databases.newPassword", { password: newPassword })}</p>
            <div className="bg-background border border-border rounded-lg p-3 mb-4">
              <code className="text-sm text-success font-mono select-all break-all">{newPassword}</code>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setNewPassword(null)}
                className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      {showCreate && <CreateDatabaseModal serverId={serverId} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); qc.invalidateQueries({ queryKey: ["databases", serverId] }); }} />}
    </div>
  );
}
