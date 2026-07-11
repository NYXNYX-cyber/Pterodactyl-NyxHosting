"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { DatabaseList } from "@/components/databases/DatabaseList";

export default function DatabasesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-text-primary">{t("databases.title")}</h2>
      </div>
      <DatabaseList serverId={id} />
    </motion.div>
  );
}
