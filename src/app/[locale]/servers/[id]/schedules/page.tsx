"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { ScheduleList } from "@/components/schedules/ScheduleList";

export default function SchedulesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <ScheduleList serverId={id} />
    </motion.div>
  );
}
