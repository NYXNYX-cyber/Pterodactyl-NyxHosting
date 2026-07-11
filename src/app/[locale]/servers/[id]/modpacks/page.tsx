"use client";

import { use } from "react";
import { ContentStore } from "@/components/content/ContentStore";

const config = { ns: "modpacks", projectType: "modpack" as const };

export default function ModpacksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <ContentStore serverId={id} config={config} />;
}
