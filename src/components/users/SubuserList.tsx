"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

interface SubuserEntry {
  uuid: string;
  username: string;
  email: string;
  image: string;
  permissions: string[];
}

const permissionGroups: Record<string, { label: string; perms: string[] }> = {
  control: {
    label: "Control",
    perms: ["control.console", "control.start", "control.stop", "control.restart"],
  },
  files: {
    label: "Files",
    perms: ["file.create", "file.read", "file.read-content", "file.update", "file.delete", "file.archive", "file.sftp"],
  },
  backups: {
    label: "Backups",
    perms: ["backup.create", "backup.read", "backup.delete", "backup.download", "backup.restore"],
  },
  databases: {
    label: "Databases",
    perms: ["database.create", "database.read", "database.update", "database.delete", "database.view_password"],
  },
  schedules: {
    label: "Schedules",
    perms: ["schedule.create", "schedule.read", "schedule.update", "schedule.delete"],
  },
  startup: {
    label: "Startup",
    perms: ["startup.read", "startup.update", "startup.docker_image"],
  },
  allocations: {
    label: "Allocations",
    perms: ["allocation.read", "allocation.create", "allocation.update", "allocation.delete"],
  },
  settings: {
    label: "Settings",
    perms: ["settings.rename", "settings.reinstall"],
  },
};

interface SubuserListProps {
  serverId: string;
}

export function SubuserList({ serverId }: SubuserListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [email, setEmail] = useState("");
  const [perms, setPerms] = useState<string[]>([]);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery<{ data: { attributes: SubuserEntry }[] }>({
    queryKey: ["subusers", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/users`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const subusers = data?.data || [];

  const togglePerm = (perm: string) => {
    setPerms((prev) => prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]);
  };

  const toggleGroup = (group: Record<string, { label: string; perms: string[] }>[string]) => {
    const allIncluded = group.perms.every((p) => perms.includes(p));
    if (allIncluded) {
      setPerms((prev) => prev.filter((p) => !group.perms.includes(p)));
    } else {
      setPerms((prev) => [...new Set([...prev, ...group.perms])]);
    }
  };

  const handleAdd = async () => {
    if (!email.trim()) return;
    setAdding(true);
    try {
      await fetch(`/api/servers/${serverId}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), permissions: perms }),
      });
      setShowAdd(false);
      setEmail("");
      setPerms([]);
      qc.invalidateQueries({ queryKey: ["subusers", serverId] });
    } catch { /* ignored */ } finally { setAdding(false); }
  };

  const handleDelete = async (userId: string) => {
    setDeletingId(userId);
    try {
      await fetch(`/api/servers/${serverId}/users/${userId}`, { method: "DELETE" });
      qc.invalidateQueries({ queryKey: ["subusers", serverId] });
    } catch { /* ignored */ } finally { setDeletingId(null); }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-text-primary">{t("users.title")}</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t("users.add")}
        </button>
      </div>

      {subusers.length === 0 && !error ? (
        <div className="bg-surface border border-border rounded-xl flex flex-col items-center justify-center py-16 gap-3">
          <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <p className="text-text-muted text-sm">{t("users.empty")}</p>
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
                <th className="py-2 px-4 font-medium">{t("users.email")}</th>
                <th className="py-2 px-4 font-medium">{t("users.permissions")}</th>
                <th className="py-2 px-4 font-medium text-right w-12" />
              </tr>
            </thead>
            <tbody>
              {subusers.map((s) => {
                const attrs = s.attributes;
                return (
                  <tr key={attrs.uuid} className="border-b border-border hover:bg-surface-alt/50 transition-colors">
                    <td className="py-2 px-4">
                      <span className="text-sm text-text-primary">{attrs.email}</span>
                    </td>
                    <td className="py-2 px-4">
                      <div className="flex flex-wrap gap-1">
                        {attrs.permissions.slice(0, 4).map((p) => (
                          <span key={p} className="px-1.5 py-0.5 text-[10px] bg-primary/10 text-primary rounded font-mono">{p}</span>
                        ))}
                        {attrs.permissions.length > 4 && (
                          <span className="px-1.5 py-0.5 text-[10px] bg-surface-alt text-text-muted rounded">+{attrs.permissions.length - 4}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-4 text-right">
                      <button
                        onClick={() => handleDelete(attrs.uuid)}
                        disabled={deletingId === attrs.uuid}
                        className="p-1.5 rounded hover:bg-danger/10 text-text-muted hover:text-danger disabled:opacity-50 transition-colors"
                        title={t("users.delete")}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowAdd(false)}>
          <div className="bg-surface border border-border rounded-xl w-full max-w-lg m-4 p-5 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-text-primary mb-4">{t("users.add")}</h3>
            <label className="block text-xs text-text-muted mb-1">{t("users.email")}</label>
            <input
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-4"
            />
            <label className="block text-xs text-text-muted mb-2">{t("users.permissions")}</label>
            <div className="space-y-3 mb-4">
              {Object.entries(permissionGroups).map(([key, group]) => {
                const allIncluded = group.perms.every((p) => perms.includes(p));
                return (
                  <div key={key}>
                    <label className="flex items-center gap-2 cursor-pointer mb-1">
                      <input
                        type="checkbox"
                        checked={allIncluded}
                        onChange={() => toggleGroup(group)}
                        className="rounded"
                      />
                      <span className="text-sm font-medium text-text-primary">{group.label}</span>
                    </label>
                    <div className="ml-6 flex flex-wrap gap-2">
                      {group.perms.map((p) => {
                        const shortName = p.split(".").pop() || p;
                        return (
                          <label key={p} className="flex items-center gap-1 text-xs text-text-muted cursor-pointer">
                            <input
                              type="checkbox"
                              checked={perms.includes(p)}
                              onChange={() => togglePerm(p)}
                              className="rounded"
                            />
                            {shortName}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowAdd(false)} className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors">{t("common.cancel")}</button>
              <button onClick={handleAdd} disabled={adding || !email.trim()} className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors">
                {adding ? t("common.loading") : t("users.add")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
