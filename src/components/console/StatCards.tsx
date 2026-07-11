"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import type { ServerStats } from "@/types/console";

interface StatCardsProps {
  stats: ServerStats;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 ** 4) return (bytes / 1024 ** 4).toFixed(1) + " TB";
  if (bytes >= 1024 ** 3) return (bytes / 1024 ** 3).toFixed(1) + " GB";
  if (bytes >= 1024 ** 2) return (bytes / 1024 ** 2).toFixed(0) + " MB";
  if (bytes >= 1024) return (bytes / 1024).toFixed(0) + " KB";
  return bytes + " B";
}

function formatBytesPerSec(bytes: number): string {
  if (bytes >= 1024 ** 2) return (bytes / 1024 ** 2).toFixed(1) + " MB/s";
  if (bytes >= 1024) return (bytes / 1024).toFixed(0) + " KB/s";
  return bytes + " B/s";
}

function formatUptime(ms: number): string {
  if (ms === 0) return "0m";
  const totalSeconds = Math.floor(ms / 1000);
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.floor((totalSeconds % 86400) / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  parts.push(`${m}m`);
  return parts.join(" ");
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 min-w-0 bg-surface border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
    >
      <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-bold text-text-primary tabular-nums">{value}</p>
      {sub && <p className="text-xs text-text-muted mt-0.5 tabular-nums">{sub}</p>}
    </motion.div>
  );
}

export function StatCards({ stats }: StatCardsProps) {
  const t = useTranslations();

  const cpuVal = Math.max(0, Math.min(100, Math.round(stats.cpu)));
  const memUsed = formatBytes(stats.memory);
  const memMax = formatBytes(stats.memoryMax);
  const memPct = stats.memoryMax > 0 ? Math.round((stats.memory / stats.memoryMax) * 100) : 0;
  const diskUsed = formatBytes(stats.disk);
  const diskMax = formatBytes(stats.diskMax);
  const diskPct = stats.diskMax > 0 ? Math.round((stats.disk / stats.diskMax) * 100) : 0;

  return (
    <div className="flex gap-3 flex-wrap">
      <StatCard label={t("console.stats.cpu")} value={`${cpuVal}%`} sub={stats.uptime > 0 ? `${stats.cpu >= 80 ? "Tinggi" : "Normal"}` : undefined} />
      <StatCard label={t("console.stats.ram")} value={`${memUsed} / ${memMax}`} sub={`${memPct}%`} />
      <StatCard label={t("console.stats.disk")} value={`${diskUsed} / ${diskMax}`} sub={`${diskPct}%`} />
      <StatCard label={t("console.stats.uptime")} value={formatUptime(stats.uptime)} sub={stats.uptime > 0 ? `${t("console.stats.networkIn")}: ${formatBytesPerSec(stats.networkRx)} · ${t("console.stats.networkOut")}: ${formatBytesPerSec(stats.networkTx)}` : undefined} />
    </div>
  );
}
