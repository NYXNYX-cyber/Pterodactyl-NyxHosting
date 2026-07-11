"use client";

import { motion } from "framer-motion";

interface PaginationProps {
  current: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ current, total, onPageChange }: PaginationProps) {
  if (total <= 1) return null;

  const pages: (number | "...")[] = [];
  const delta = 2;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        onClick={() => onPageChange(current - 1)}
        disabled={current <= 1}
        className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary disabled:opacity-30 transition-colors"
      >
        &#171;
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="px-2 text-text-muted text-sm">...</span>
        ) : (
          <motion.button
            key={p}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPageChange(p as number)}
            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
              p === current
                ? "bg-primary text-white"
                : "text-text-muted hover:text-text-primary hover:bg-surface-alt"
            }`}
          >
            {p}
          </motion.button>
        )
      )}

      <button
        onClick={() => onPageChange(current + 1)}
        disabled={current >= total}
        className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary disabled:opacity-30 transition-colors"
      >
        &#187;
      </button>
    </div>
  );
}
