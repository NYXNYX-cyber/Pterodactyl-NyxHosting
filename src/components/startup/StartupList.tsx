"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

interface StartupVariable {
  name: string;
  description: string;
  env_variable: string;
  default_value: string;
  server_value: string;
  rules: string;
}

interface StartupListProps {
  serverId: string;
}

export function StartupList({ serverId }: StartupListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [editingVar, setEditingVar] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saving, setSaving] = useState(false);

  const { data, isLoading, error } = useQuery<{
    data: {
      variables: StartupVariable[];
      docker_images: Record<string, string>;
      startup_command: string;
      raw_startup_command: string;
      egg: string;
    };
  }>({
    queryKey: ["startup", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/startup`);
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      return { data: json.data || json.attributes || json };
    },
  });

  const handleSave = async (envVar: string) => {
    setSaving(true);
    try {
      await fetch(`/api/servers/${serverId}/startup/variable`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: envVar, value: editValue }),
      });
      setEditingVar(null);
      qc.invalidateQueries({ queryKey: ["startup", serverId] });
    } catch { /* ignored */ } finally { setSaving(false); }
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

  const sData = data?.data;

  return (
    <div className="space-y-4">
      <div className="bg-surface border border-border rounded-xl p-4 space-y-2">
        <div>
          <span className="text-xs text-text-muted">{t("startup.dockerImage")}</span>
          <p className="text-sm text-text-primary font-mono">{sData?.docker_images ? Object.values(sData.docker_images)[0] : "\u2014"}</p>
        </div>
        <div>
          <span className="text-xs text-text-muted">{t("startup.startupCommand")}</span>
          <p className="text-sm text-text-primary font-mono break-all">{sData?.raw_startup_command || "\u2014"}</p>
        </div>
        <div>
          <span className="text-xs text-text-muted">{t("startup.egg")}</span>
          <p className="text-sm text-text-primary">{sData?.egg || "\u2014"}</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
              <th className="py-2 px-4 font-medium">{t("startup.variableKey")}</th>
              <th className="py-2 px-4 font-medium">{t("startup.variableValue")}</th>
              <th className="py-2 px-4 font-medium hidden md:table-cell">{t("startup.variableDescription")}</th>
            </tr>
          </thead>
          <tbody>
            {(sData?.variables || []).map((v) => (
              <tr key={v.env_variable} className="border-b border-border hover:bg-surface-alt/50 transition-colors">
                <td className="py-2 px-4 text-sm text-text-primary font-mono">{v.env_variable}</td>
                <td className="py-2 px-4">
                  {editingVar === v.env_variable ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") handleSave(v.env_variable); if (e.key === "Escape") setEditingVar(null); }}
                        className="flex-1 px-2 py-1 bg-background border border-border rounded text-sm text-text-primary font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button
                        onClick={() => handleSave(v.env_variable)}
                        disabled={saving}
                        className="px-2 py-1 text-xs bg-primary text-white rounded hover:bg-primary/90 disabled:opacity-50"
                      >
                        {t("startup.saveVariable")}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setEditingVar(v.env_variable); setEditValue(v.server_value || v.default_value); }}
                      disabled={v.env_variable === "SERVER_JARFILE"}
                      className="text-sm text-text-primary font-mono hover:text-primary transition-colors text-left disabled:text-text-muted disabled:cursor-not-allowed"
                      title={v.env_variable === "SERVER_JARFILE" ? t("startup.serverJarLocked") : undefined}
                    >
                      {v.server_value || v.default_value || "\u2014"}
                    </button>
                  )}
                </td>
                <td className="py-2 px-4 text-xs text-text-muted hidden md:table-cell">{v.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
