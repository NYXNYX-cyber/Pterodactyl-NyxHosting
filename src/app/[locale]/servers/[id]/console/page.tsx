"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { usePteroConsole } from "@/hooks/usePteroConsole";
import { ConsoleTerminal } from "@/components/console/ConsoleTerminal";
import { PowerActions } from "@/components/console/PowerActions";
import { CommandInput } from "@/components/console/CommandInput";
import { StatCards } from "@/components/console/StatCards";
import { StatsCharts } from "@/components/console/StatsCharts";

export default function ConsolePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const t = useTranslations();
  const { lines, stats, status, connectionState, sendCommand, sendPowerSignal } = usePteroConsole(id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 h-full flex flex-col"
    >
      <StatCards stats={stats} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-text-primary">{t("sidebar.console")}</h2>
        <PowerActions status={status} onPowerSignal={sendPowerSignal} />
      </div>

      <StatsCharts stats={stats} />

      <div className="flex-1 min-h-0">
        <ConsoleTerminal lines={lines} connectionState={connectionState} />
      </div>

      <CommandInput onSend={sendCommand} />
    </motion.div>
  );
}
