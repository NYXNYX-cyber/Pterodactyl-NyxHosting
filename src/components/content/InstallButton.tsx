"use client";

import { motion } from "framer-motion";

interface InstallButtonProps {
  state: "idle" | "installing" | "success" | "error";
  onClick: () => void;
  disabled?: boolean;
}

export function InstallButton({ state, onClick, disabled }: InstallButtonProps) {
  const labels: Record<typeof state, string> = {
    idle: "Install",
    installing: "Menginstall...",
    success: "Terpasang",
    error: "Gagal — Coba Lagi",
  };

  const baseClass =
    "w-full py-2.5 text-sm font-medium rounded-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed";

  const colorClass: Record<typeof state, string> = {
    idle: "bg-primary hover:bg-primary-hover text-white",
    installing: "bg-surface-alt text-text-muted cursor-wait",
    success: "bg-success/20 text-success",
    error: "bg-danger/10 text-danger hover:bg-danger/20",
  };

  return (
    <motion.button
      whileTap={state === "idle" ? { scale: 0.97 } : {}}
      onClick={onClick}
      disabled={disabled || state === "installing" || state === "success"}
      className={`${baseClass} ${colorClass[state]}`}
    >
      {state === "installing" && (
        <svg className="inline w-4 h-4 mr-2 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {state === "success" && (
        <svg className="inline w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )}
      {labels[state]}
    </motion.button>
  );
}
