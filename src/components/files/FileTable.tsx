"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FileRow, FileEntry } from "./FileRow";

interface FileTableProps {
  serverId: string;
  directory: string;
  onNavigate: (dir: string) => void;
  onEdit: (name: string) => void;
  onRename: (name: string) => void;
  onDelete: (name: string, isFile: boolean) => void;
  onDownload: (name: string) => void;
}

export function FileTable({
  serverId,
  directory,
  onNavigate,
  onEdit,
  onRename,
  onDelete,
  onDownload,
}: FileTableProps) {
  const t = useTranslations();

  const { data, isLoading, error } = useQuery<FileEntry[]>({
    queryKey: ["files", serverId, directory],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/files?directory=${encodeURIComponent(directory)}`);
      if (!res.ok) throw new Error("Failed to fetch files");
      const json = await res.json();
      return (json.data || []).map(
        (item: { attributes: Record<string, unknown> }) => {
          const mime = (item.attributes.mimetype as string) || "";
          const editable = mime.startsWith("text/")
            || mime.includes("json")
            || mime.includes("yaml")
            || mime === "application/xml"
            || mime.includes("javascript");
          return {
            ...item.attributes,
            is_editable: editable,
          };
        }
      ) as FileEntry[];
    },
  });

  const entries = data || [];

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
        <p className="text-danger text-sm">{t("files.error")}</p>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
        <p className="text-text-muted text-sm">{t("files.empty")}</p>
      </div>
    );
  }

  const dirs = entries.filter((e) => !e.is_file);
  const files = entries.filter((e) => e.is_file);
  const sorted = [...dirs, ...files];

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-border text-left text-xs text-text-muted uppercase tracking-wider">
          <th className="py-2 px-3 font-medium">{t("files.name")}</th>
          <th className="py-2 px-3 font-medium text-right">{t("files.size")}</th>
          <th className="py-2 px-3 font-medium hidden md:table-cell">{t("files.modified")}</th>
          <th className="py-2 px-3 font-medium text-right w-12" />
        </tr>
      </thead>
      <tbody>
        {sorted.map((entry) => (
          <FileRow
            key={`${entry.name}-${entry.is_file ? "f" : "d"}`}
            entry={entry}
            onNavigate={onNavigate}
            onEdit={onEdit}
            onRename={onRename}
            onDelete={onDelete}
            onDownload={onDownload}
          />
        ))}
      </tbody>
    </table>
  );
}
