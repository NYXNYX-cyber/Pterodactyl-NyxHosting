"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { InstallButton } from "./InstallButton";

export interface DetailPlugin {
  slug: string;
  title: string;
  description: string;
  body: string;
  author: string;
  iconUrl: string;
  downloads: number;
  follows: number;
  updatedAt: string;
  categories: string[];
  versions: { id: string; name: string; gameVersions: string[]; loaders: string[] }[];
  serverMcVersion?: string;
}

interface DetailPanelProps {
  plugin: DetailPlugin | null;
  onClose: () => void;
  onInstall: (versionId: string) => void;
  installState?: "idle" | "installing" | "success" | "error";
}

function parseMarkdownBody(body: string): string {
  return body
    .replace(/###\s+(.+)/g, '<h4 class="font-semibold text-text-primary mt-4 mb-1 text-sm">$1</h4>')
    .replace(/##\s+(.+)/g, '<h3 class="font-bold text-text-primary mt-5 mb-2">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');
}

export function DetailPanel({ plugin, onClose, onInstall, installState }: DetailPanelProps) {
  const [selectedVersion, setSelectedVersion] = useState("");

  return (
    <AnimatePresence>
      {plugin && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-surface border-l border-border z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-surface-alt border border-border flex items-center justify-center text-lg font-bold text-text-muted">
                    {plugin.title.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-text-primary">{plugin.title}</h2>
                    <p className="text-sm text-text-muted">By {plugin.author}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-alt transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {plugin.categories.map((cat) => (
                  <span key={cat} className="px-2 py-0.5 text-xs font-medium rounded-md bg-primary/10 text-primary">
                    {cat}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-sm text-text-muted mb-6">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  {(plugin.downloads / 1000000).toFixed(1)}M downloads
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {(plugin.follows / 1000).toFixed(1)}K follows
                </span>
              </div>

              <div
                className="text-sm text-text-muted leading-relaxed mb-6 prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: parseMarkdownBody(plugin.body) }}
              />

              {plugin.versions.length > 0 && (
                <div className="border-t border-border pt-4">
                  <h4 className="text-sm font-semibold text-text-primary mb-3">Pilih Versi</h4>
                  <select
                    value={selectedVersion}
                    onChange={(e) => setSelectedVersion(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-1 focus:ring-primary mb-3"
                  >
                    <option value="">Pilih versi...</option>
                    {plugin.versions.map((v) => {
                      const compatible = !plugin.serverMcVersion || v.gameVersions.includes(plugin.serverMcVersion);
                      return (
                        <option
                          key={v.id}
                          value={v.id}
                          disabled={!compatible}
                        >
                          {v.name}{!compatible ? " (Tidak kompatibel)" : ""}
                        </option>
                      );
                    })}
                  </select>

                  <InstallButton
                    state={installState || "idle"}
                    onClick={() => selectedVersion && onInstall(selectedVersion)}
                    disabled={!selectedVersion}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
