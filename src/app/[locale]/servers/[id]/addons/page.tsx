"use client";

import { use } from "react";
import { ContentStore } from "@/components/content/ContentStore";

const config = { ns: "addons", projectType: "addon" as const };

export default function AddonsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <ContentStore serverId={id} config={config} />;
}
