"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import type { ConsoleLine, ConnectionState } from "@/types/console";

interface ConsoleTerminalProps {
  lines: ConsoleLine[];
  connectionState: ConnectionState;
}

const variantStyles: Record<ConsoleLine["variant"], string> = {
  info: "text-console-info",
  warn: "text-console-warn",
  error: "text-console-error",
  command: "text-console-command",
  system: "text-console-system",
  chat: "text-console-chat",
};

function LogLine({ line }: { line: ConsoleLine }) {
  return (
    <div className="flex gap-3 font-mono text-[13px] leading-relaxed hover:bg-white/[0.02] px-3 transition-colors">
      <span className="text-console-muted shrink-0 select-none">{line.timestamp}</span>
      <span className={variantStyles[line.variant] + " whitespace-pre-wrap break-all"}>{line.text}</span>
    </div>
  );
}

export function ConsoleTerminal({ lines, connectionState }: ConsoleTerminalProps) {
  const t = useTranslations();
  const scrollRef = useRef<HTMLDivElement>(null);
  const shouldAutoScroll = useRef(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      shouldAutoScroll.current = scrollHeight - scrollTop - clientHeight < 50;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (shouldAutoScroll.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className="relative flex flex-col h-full rounded-xl border border-border bg-console-bg overflow-hidden">
      {connectionState !== "connected" && (
        <motion.div
          initial={{ y: -32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`absolute top-0 left-0 right-0 z-10 px-4 py-2 text-center text-sm font-medium ${
            connectionState === "reconnecting"
              ? "bg-yellow-600/90 text-white"
              : "bg-danger/90 text-white"
          }`}
        >
          {connectionState === "reconnecting"
            ? t("console.disconnected")
            : t("console.reconnectFailed")}
          {connectionState === "disconnected" && (
            <button
              onClick={() => window.location.reload()}
              className="ml-2 underline hover:no-underline"
            >
              {t("console.reload")}
            </button>
          )}
        </motion.div>
      )}

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-3"
      >
        {lines.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-console-muted text-sm font-mono animate-pulse">
              {t("console.waiting")}
            </p>
          </div>
        ) : (
          <div className="space-y-0.5">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <motion.div
                  key={line.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <LogLine line={line} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
