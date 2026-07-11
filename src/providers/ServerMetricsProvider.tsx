"use client";

import { createContext, useContext, useState, useCallback, useRef, type ReactNode } from "react";
import type { ServerStats } from "@/types/console";

const INITIAL_STATS: ServerStats = {
  cpu: 0,
  memory: 0,
  memoryMax: 0,
  disk: 0,
  diskMax: 0,
  networkRx: 0,
  networkTx: 0,
  uptime: 0,
};

interface MetricsState {
  [serverId: string]: ServerStats;
}

type PublishFn = (serverId: string, stats: ServerStats) => void;

const MetricsContext = createContext<MetricsState>({});
const PublishContext = createContext<PublishFn | null>(null);

export function ServerMetricsProvider({ children }: { children: ReactNode }) {
  const [metrics, setMetrics] = useState<MetricsState>({});

  const publish = useCallback((serverId: string, stats: ServerStats) => {
    setMetrics((prev) => ({ ...prev, [serverId]: stats }));
  }, []);

  return (
    <PublishContext.Provider value={publish}>
      <MetricsContext.Provider value={metrics}>
        {children}
      </MetricsContext.Provider>
    </PublishContext.Provider>
  );
}

export function usePublishMetrics(serverId: string) {
  const publish = useContext(PublishContext);
  if (!publish) throw new Error("usePublishMetrics must be used within ServerMetricsProvider");

  const serverIdRef = useRef(serverId);
  serverIdRef.current = serverId;

  return useCallback(
    (stats: ServerStats) => {
      publish(serverIdRef.current, stats);
    },
    [publish]
  );
}

export function useServerMetrics(serverId: string): ServerStats {
  const metrics = useContext(MetricsContext);
  if (!metrics) throw new Error("useServerMetrics must be used within ServerMetricsProvider");
  return metrics[serverId] ?? INITIAL_STATS;
}
