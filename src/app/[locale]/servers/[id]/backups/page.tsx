"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { BackupList } from "@/components/backups/BackupList";

export default function BackupsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <BackupList serverId={id} />
    </motion.div>
  );
}
