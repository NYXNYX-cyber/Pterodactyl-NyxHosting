"use client";

import { use } from "react";
import { ContentStore } from "@/components/content/ContentStore";

const config = { ns: "resourcepacks", projectType: "resourcepack" as const };

export default function ResourcepacksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <ContentStore serverId={id} config={config} />;
}
