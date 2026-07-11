"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { StartupList } from "@/components/startup/StartupList";

export default function StartupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary">{t("startup.title")}</h2>
      <StartupList serverId={id} />
    </motion.div>
  );
}
