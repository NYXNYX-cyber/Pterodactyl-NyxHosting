"use client";

import { useState } from "react";

export interface FileEntry {
  name: string;
  mode: string;
  size: number;
  is_file: boolean;
  is_symlink: boolean;
  is_editable: boolean;
  mimetype: string;
  created_at: string;
  modified_at: string;
}

interface FileRowProps {
  entry: FileEntry;
  onNavigate: (name: string) => void;
  onEdit: (name: string) => void;
  onRename: (name: string) => void;
  onDelete: (name: string, isFile: boolean) => void;
  onDownload: (name: string) => void;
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
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
      + " " + d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  } catch {
    return dateStr;
  }
}

export function FileRow({
  entry,
  onNavigate,
  onEdit,
  onRename,
  onDelete,
  onDownload,
}: FileRowProps) {
  const [openMenu, setOpenMenu] = useState(false);

  const handleDoubleClick = () => {
    if (!entry.is_file) {
      onNavigate(entry.name);
    } else if (entry.is_editable) {
      onEdit(entry.name);
    }
  };

  return (
    <tr
      className="border-b border-border hover:bg-surface-alt/50 transition-colors cursor-pointer"
      onDoubleClick={handleDoubleClick}
    >
      <td className="py-2 px-3">
        <div className="flex items-center gap-2">
          {entry.is_file ? (
            <svg className="w-4 h-4 text-text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-primary shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
            </svg>
          )}
          <span className={`text-sm truncate max-w-[300px] ${entry.is_file ? "text-text-primary" : "text-primary font-medium"}`}>
            {entry.name}
          </span>
        </div>
      </td>
      <td className="py-2 px-3 text-sm text-text-muted text-right">
        {entry.is_file ? formatSize(entry.size) : "\u2014"}
      </td>
      <td className="py-2 px-3 text-sm text-text-muted hidden md:table-cell">
        {formatDate(entry.modified_at)}
      </td>
      <td className="py-2 px-3 text-right relative">
        <button
          onClick={(e) => { e.stopPropagation(); setOpenMenu(!openMenu); }}
          className="p-1 rounded hover:bg-surface-alt text-text-muted hover:text-text-primary transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 5v.01M12 12v.01M12 19v.01" />
          </svg>
        </button>
        {openMenu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(false)} />
            <div className="absolute right-0 top-full mt-1 z-20 w-40 bg-surface border border-border rounded-lg shadow-lg py-1">
              {entry.is_editable && (
                <button
                  onClick={() => { setOpenMenu(false); onEdit(entry.name); }}
                  className="w-full text-left px-3 py-1.5 text-sm text-text-primary hover:bg-surface-alt transition-colors flex items-center gap-2"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
              )}
              {entry.is_file && (
                <button
                  onClick={() => { setOpenMenu(false); onDownload(entry.name); }}
                  className="w-full text-left px-3 py-1.5 text-sm text-text-primary hover:bg-surface-alt transition-colors flex items-center gap-2"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </button>
              )}
              <button
                onClick={() => { setOpenMenu(false); onRename(entry.name); }}
                className="w-full text-left px-3 py-1.5 text-sm text-text-primary hover:bg-surface-alt transition-colors flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                Rename
              </button>
              <hr className="my-1 border-border" />
              <button
                onClick={() => { setOpenMenu(false); onDelete(entry.name, entry.is_file); }}
                className="w-full text-left px-3 py-1.5 text-sm text-danger hover:bg-danger/10 transition-colors flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </>
        )}
      </td>
    </tr>
  );
}
