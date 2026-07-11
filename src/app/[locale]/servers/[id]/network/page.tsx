"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AllocationList } from "@/components/network/AllocationList";

export default function NetworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary">{t("network.title")}</h2>
      <AllocationList serverId={id} />
    </motion.div>
  );
}
