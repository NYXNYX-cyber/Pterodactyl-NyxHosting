"use client";

import { use } from "react";
import { EggGrid } from "@/components/egg/EggGrid";

export default function EggChangerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <EggGrid serverId={id} />;
}
