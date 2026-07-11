"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { SubuserList } from "@/components/users/SubuserList";

export default function UsersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <SubuserList serverId={id} />
    </motion.div>
  );
}
