"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

interface AllocationEntry {
  id: number;
  ip: string;
  alias: string | null;
  port: number;
  notes: string | null;
  is_default: boolean;
}

interface AllocationListProps {
  serverId: string;
}

export function AllocationList({ serverId }: AllocationListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [editingNotes, setEditingNotes] = useState<number | null>(null);
  const [notesText, setNotesText] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [settingPrimary, setSettingPrimary] = useState<number | null>(null);

  const { data, isLoading, error } = useQuery<{ data: { attributes: AllocationEntry }[] }>({
    queryKey: ["network", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/network`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const allocations = data?.data || [];

  const handleSetPrimary = async (allocId: number) => {
    setSettingPrimary(allocId);
    try {
      await fetch(`/api/servers/${serverId}/network/${allocId}/primary`, { method: "POST" });
      qc.invalidateQueries({ queryKey: ["network", serverId] });
    } catch { /* ignored */ } finally { setSettingPrimary(null); }
  };

  const handleSaveNotes = async (allocId: number) => {
    setSavingNotes(true);
    try {
      await fetch(`/api/servers/${serverId}/network/${allocId}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesText }),
      });
      setEditingNotes(null);
      qc.invalidateQueries({ queryKey: ["network", serverId] });
    } catch { /* ignored */ } finally { setSavingNotes(false); }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
            <th className="py-2 px-4 font-medium">{t("network.aliases")}</th>
            <th className="py-2 px-4 font-medium">IP:Port</th>
            <th className="py-2 px-4 font-medium hidden md:table-cell">{t("network.notes")}</th>
            <th className="py-2 px-4 font-medium text-right w-12" />
          </tr>
        </thead>
        <tbody>
          {allocations.map((a) => {
            const attrs = a.attributes;
            return (
              <tr key={attrs.id} className="border-b border-border hover:bg-surface-alt/50 transition-colors">
                <td className="py-2 px-4">
                  <div className="flex items-center gap-2">
                    {attrs.is_default && (
                      <span className="text-xs text-success font-medium">{t("network.primary")}</span>
                    )}
                    <span className="text-sm text-text-primary">{attrs.alias || "\u2014"}</span>
                  </div>
                </td>
                <td className="py-2 px-4 text-sm text-text-primary font-mono">{attrs.ip}:{attrs.port}</td>
                <td className="py-2 px-4 hidden md:table-cell">
                  {editingNotes === attrs.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        value={notesText}
                        onChange={(e) => setNotesText(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") handleSaveNotes(attrs.id); if (e.key === "Escape") setEditingNotes(null); }}
                        placeholder={t("network.notesPlaceholder")}
                        className="flex-1 px-2 py-1 bg-background border border-border rounded text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button
                        onClick={() => handleSaveNotes(attrs.id)}
                        disabled={savingNotes}
                        className="text-xs text-primary hover:underline"
                      >
                        {t("common.save")}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setEditingNotes(attrs.id); setNotesText(attrs.notes || ""); }}
                      className="text-sm text-text-muted hover:text-text-primary transition-colors text-left cursor-pointer"
                    >
                      {attrs.notes || t("network.notesPlaceholder")}
                    </button>
                  )}
                </td>
                <td className="py-2 px-4 text-right">
                  {!attrs.is_default && (
                    <button
                      onClick={() => handleSetPrimary(attrs.id)}
                      disabled={settingPrimary === attrs.id}
                      className="p-1.5 rounded hover:bg-surface-alt text-text-muted hover:text-success disabled:opacity-50 transition-colors"
                      title={t("network.setPrimary")}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
