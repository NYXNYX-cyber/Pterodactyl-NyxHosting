"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/providers/AuthProvider";
import { ThemeToggle } from "../ui/ThemeToggle";
import { motion } from "framer-motion";

export function Topbar() {
  const t = useTranslations();
  const { user } = useAuth();

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-14 shrink-0 flex items-center justify-between px-6 bg-topbar border-b border-border"
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder={t("topbar.searchPlaceholder")}
            className="w-64 pl-10 pr-4 py-1.5 text-sm bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-text-muted"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <span className="hidden sm:inline">{user?.username}</span>
        </div>
      </div>
    </motion.header>
  );
}
