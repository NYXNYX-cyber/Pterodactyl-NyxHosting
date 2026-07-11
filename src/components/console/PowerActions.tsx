"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import type { ServerStatus, PowerSignal } from "@/types/console";

interface PowerActionsProps {
  status: ServerStatus;
  onPowerSignal: (signal: PowerSignal) => void;
}

const actions: { signal: PowerSignal; icon: string; color: string; bg: string }[] = [
  {
    signal: "start",
    icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z",
    color: "text-success",
    bg: "bg-success/15",
  },
  {
    signal: "restart",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    color: "text-yellow-400",
    bg: "bg-yellow-400/15",
  },
  {
    signal: "stop",
    icon: "M6 6h12v12H6z",
    color: "text-danger",
    bg: "bg-danger/15",
  },
  {
    signal: "kill",
    icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636",
    color: "text-danger",
    bg: "bg-danger/15",
  },
];

function statusColor(status: ServerStatus): string {
  switch (status) {
    case "running": return "bg-success";
    case "starting": return "bg-yellow-400";
    case "stopping": return "bg-orange-500";
    case "offline": return "bg-danger";
  }
}

function isActionDisabled(signal: PowerSignal, status: ServerStatus, isBusy: boolean): boolean {
  if (isBusy) return true;
  if (signal === "start" && status === "running") return true;
  if (signal === "stop" && status === "offline") return true;
  if (signal === "restart" && status !== "running") return true;
  if (signal === "kill" && status === "offline") return true;
  return false;
}

export function PowerActions({ status, onPowerSignal }: PowerActionsProps) {
  const t = useTranslations();

  const isBusy = status === "starting" || status === "stopping";

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 mr-3">
        <span className={`w-3 h-3 rounded-full ${statusColor(status)} ${isBusy ? "animate-pulse" : ""}`} />
        <span className="text-base font-medium text-text-primary">
          {t(`console.status.${status}`)}
        </span>
      </div>

      <div className="h-8 w-px bg-border mx-1" />

      {actions.map(({ signal, icon, color, bg }) => {
        const disabled = isActionDisabled(signal, status, isBusy);

        return (
          <motion.button
            key={signal}
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: disabled ? 1 : 0.95 }}
            disabled={disabled}
            onClick={() => onPowerSignal(signal)}
            className={`p-3 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed ${disabled ? "text-text-muted" : `${bg} ${color} hover:brightness-125`}`}
            title={t(`console.power.${signal}`)}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d={icon} />
            </svg>
          </motion.button>
        );
      })}
    </div>
  );
}
