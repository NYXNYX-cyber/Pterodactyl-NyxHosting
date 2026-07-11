"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export interface ContentCardData {
  slug: string;
  title: string;
  description: string;
  author: string;
  iconUrl: string;
  downloads: number;
  follows: number;
  updatedAt: string;
  categories: string[];
  installed?: boolean;
}

interface ContentCardProps {
  data: ContentCardData;
  onClick: () => void;
  index?: number;
}

function relativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "Hari ini";
  if (days < 30) return `${days}h`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}bln`;
  return `${Math.floor(months / 12)}thn`;
}

function formatNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return String(n);
}

export function ContentCard({ data, onClick, index = 0 }: ContentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.2 }}
      onClick={onClick}
      className="group cursor-pointer bg-surface border border-border rounded-xl p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-surface-alt border border-border overflow-hidden shrink-0">
          <div className="w-full h-full flex items-center justify-center text-sm font-bold text-text-muted">
            {data.title.charAt(0)}
          </div>
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors truncate">
            {data.title}
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            By {data.author}
          </p>
        </div>
      </div>

      <p className="text-xs text-text-muted line-clamp-2 mb-3 leading-relaxed">
        {data.description}
      </p>

      <div className="flex items-center gap-3 text-xs text-text-muted">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {formatNum(data.downloads)}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          {formatNum(data.follows)}
        </span>
        <span className="ml-auto flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {relativeTime(data.updatedAt)}
        </span>
      </div>

      {data.installed && (
        <div className="mt-3 flex items-center gap-1.5 text-success text-xs font-medium">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Terpasang
        </div>
      )}
    </motion.div>
  );
}
