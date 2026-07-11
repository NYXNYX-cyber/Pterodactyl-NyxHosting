"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";

interface FileEditorProps {
  serverId: string;
  directory: string;
  fileName: string | null;
  onClose: () => void;
  onSaved: () => void;
}

export function FileEditor({ serverId, directory, fileName, onClose, onSaved }: FileEditorProps) {
  const t = useTranslations();
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const filePath = fileName ? (directory === "/" ? `/${fileName}` : `${directory}/${fileName}`) : "";

  const loadFile = useCallback(async () => {
    if (!filePath) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/servers/${serverId}/files/contents?file=${encodeURIComponent(filePath)}`);
      if (!res.ok) throw new Error("Failed to load file");
      const text = await res.text();
      setContent(text);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error loading file");
    } finally {
      setLoading(false);
    }
  }, [serverId, filePath]);

  useEffect(() => {
    if (fileName) loadFile();
  }, [fileName, loadFile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/files/write?file=${encodeURIComponent(filePath)}`, {
        method: "POST",
        body: content,
      });
      if (!res.ok) throw new Error("Failed to save");
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error saving file");
    } finally {
      setSaving(false);
    }
  };

  if (!fileName) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-surface border border-border rounded-xl w-full max-w-4xl max-h-[85vh] flex flex-col m-4">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="text-sm text-text-primary font-medium">{filePath}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              disabled={saving || loading}
              className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
            >
              {saving ? t("files.saving") : t("files.save")}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-alt transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex-1 min-h-0 p-4">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : error ? (
            <p className="text-danger text-sm">{error}</p>
          ) : (
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-[60vh] bg-background border border-border rounded-lg p-3 text-sm text-text-primary font-mono resize-none focus:outline-none focus:ring-1 focus:ring-primary"
              spellCheck={false}
            />
          )}
        </div>
      </div>
    </div>
  );
}
