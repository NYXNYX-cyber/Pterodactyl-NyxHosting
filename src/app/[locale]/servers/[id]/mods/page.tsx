"use client";

import { use } from "react";
import { ContentStore } from "@/components/content/ContentStore";

const config = { ns: "mods", projectType: "mod" as const };

export default function ModsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <ContentStore serverId={id} config={config} />;
}
