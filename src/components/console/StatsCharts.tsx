"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import type { ServerStats } from "@/types/console";

interface DataPoint {
  time: string;
  cpu: number;
  ram: number;
  rx: number;
  tx: number;
}

const MAX_POINTS = 60;

export function StatsCharts({ stats }: { stats: ServerStats }) {
  const t = useTranslations();
  const [data, setData] = useState<DataPoint[]>([]);
  const [collapsed, setCollapsed] = useState(true);
  const lastPush = useRef(0);

  const pushPoint = useCallback((stats: ServerStats) => {
    const now = Date.now();
    if (now - lastPush.current < 2000) return;
    lastPush.current = now;

    const time = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

    setData((prev) => {
      const next = [
        ...prev,
        {
          time,
          cpu: Math.round(stats.cpu),
          ram: stats.memoryMax > 0 ? Math.round((stats.memory / stats.memoryMax) * 100) : 0,
          rx: stats.networkRx > 0 ? Math.round(stats.networkRx / 1024) : 0,
          tx: stats.networkTx > 0 ? Math.round(stats.networkTx / 1024) : 0,
        },
      ];
      return next.slice(-MAX_POINTS);
    });
  }, []);

  useEffect(() => {
    if (stats.uptime > 0) pushPoint(stats);
  }, [stats, pushPoint]);

  const chartTheme = {
    grid: "#1f2937",
    axis: "#6b7280",
    cpu: "#2563eb",
    ram: "#22c55e",
    rx: "#8b5cf6",
    tx: "#f59e0b",
  };

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-surface-alt transition-colors"
      >
        <span className="text-sm font-medium text-text-primary">{t("console.stats.charts")}</span>
        <div className="flex items-center gap-1.5 text-xs text-text-muted">
          <span>{collapsed ? "Show" : "Hide"}</span>
          <motion.svg
          animate={{ rotate: collapsed ? 0 : 180 }}
          className="w-5 h-5"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: collapsed ? 0 : "auto", opacity: collapsed ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 pt-0 max-h-80 overflow-y-auto">
          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2 text-center">CPU %</p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.cpu} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={chartTheme.cpu} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: chartTheme.axis }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: chartTheme.axis }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                />
                <Area type="monotone" dataKey="cpu" stroke={chartTheme.cpu} strokeWidth={1.5} fill="url(#cpuGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2 text-center">RAM %</p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ramGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.ram} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={chartTheme.ram} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: chartTheme.axis }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: chartTheme.axis }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                />
                <Area type="monotone" dataKey="ram" stroke={chartTheme.ram} strokeWidth={1.5} fill="url(#ramGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2 text-center">{t("console.stats.networkIn")} (KB/s)</p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="rxGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.rx} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={chartTheme.rx} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: chartTheme.axis }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: chartTheme.axis }} />
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                />
                <Area type="monotone" dataKey="rx" stroke={chartTheme.rx} strokeWidth={1.5} fill="url(#rxGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2 text-center">{t("console.stats.networkOut")} (KB/s)</p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="txGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.tx} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={chartTheme.tx} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: chartTheme.axis }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: chartTheme.axis }} />
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                />
                <Area type="monotone" dataKey="tx" stroke={chartTheme.tx} strokeWidth={1.5} fill="url(#txGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
