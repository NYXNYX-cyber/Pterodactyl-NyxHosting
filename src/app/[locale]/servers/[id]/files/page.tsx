"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { FileManager } from "@/components/files/FileManager";

export default function FilesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <FileManager serverId={id} />
    </motion.div>
  );
}
