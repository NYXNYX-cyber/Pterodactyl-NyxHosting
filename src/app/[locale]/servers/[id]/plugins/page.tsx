"use client";

import { use } from "react";
import { ContentStore } from "@/components/content/ContentStore";

const pluginsConfig = { ns: "plugins", projectType: "plugin" as const };

export default function PluginsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <ContentStore serverId={id} config={pluginsConfig} />;
}
