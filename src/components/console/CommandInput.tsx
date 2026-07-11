"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";

interface CommandInputProps {
  onSend: (cmd: string) => void;
  disabled?: boolean;
}

export function CommandInput({ onSend, disabled }: CommandInputProps) {
  const t = useTranslations();
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = value.trim();
    if (cmd) {
      onSend(cmd);
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3 py-2 border-t border-border bg-console-input">
      <span className="text-console-command font-mono text-sm select-none">&gt;</span>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        placeholder={t("console.commandPlaceholder")}
        className="flex-1 bg-transparent text-console-info font-mono text-sm outline-none placeholder:text-console-muted/50"
        autoComplete="off"
        spellCheck={false}
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="px-2 py-1 text-xs font-medium text-text-muted hover:text-primary disabled:opacity-30 transition-colors"
      >
        {t("console.sendCommand")}
      </button>
    </form>
  );
}
