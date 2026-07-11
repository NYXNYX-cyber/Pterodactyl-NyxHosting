"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

export function InfoBanner() {
  const t = useTranslations();
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("nyxhosting_banner_dismissed") === "true";
  });

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("nyxhosting_banner_dismissed", "true");
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden bg-primary/10 border-b border-primary/20"
        >
          <div className="flex items-center justify-between px-6 py-2">
            <p className="text-sm text-primary">{t("banner.text")}</p>
            <button
              onClick={handleDismiss}
              className="p-1 rounded hover:bg-primary/10 transition-colors text-primary/70 hover:text-primary"
              aria-label={t("banner.dismiss")}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
