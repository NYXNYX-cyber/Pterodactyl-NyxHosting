"use client";

import { motion } from "framer-motion";
import type { ContentCardData } from "./ContentCard";
import { ContentCard } from "./ContentCard";

interface ContentGridProps {
  items: ContentCardData[];
  onCardClick: (slug: string) => void;
  emptyMessage?: string;
}

export function ContentGrid({ items, onCardClick, emptyMessage = "Tidak ada hasil." }: ContentGridProps) {
  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <svg className="w-16 h-16 text-text-muted/30 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-text-muted text-sm">{emptyMessage}</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {items.map((item, i) => (
        <ContentCard
          key={item.slug}
          data={item}
          index={i}
          onClick={() => onCardClick(item.slug)}
        />
      ))}
    </div>
  );
}
