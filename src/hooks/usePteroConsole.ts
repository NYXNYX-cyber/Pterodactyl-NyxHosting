"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type {
  ConsoleLine,
  ServerStats,
  ServerStatus,
  ConnectionState,
  PowerSignal,
} from "@/types/console";
import { usePublishMetrics } from "@/providers/ServerMetricsProvider";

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

interface PteroStatsPayload {
  state?: string;
  memory_bytes?: number;
  memory_limit_bytes?: number;
  cpu_absolute?: number;
  disk_bytes?: number;
  network?: {
    rx_bytes: number;
    tx_bytes: number;
  };
  uptime?: number;
}

function stripAnsi(text: string): string {
  return text.replace(/\u001b\[[\d;]*[a-zA-Z]/g, "");
}

function formatTimestamp(): string {
  const now = new Date();
  return now.toLocaleTimeString("en-GB", { hour12: false });
}

export function usePteroConsole(serverId: string) {
  const [lines, setLines] = useState<ConsoleLine[]>([]);
  const [stats, setStats] = useState<ServerStats>(INITIAL_STATS);
  const [status, setStatus] = useState<ServerStatus>("offline");
  const [connectionState, setConnectionState] = useState<ConnectionState>("reconnecting");

  const publishMetrics = usePublishMetrics(serverId);
  const publishMetricsRef = useRef(publishMetrics);
  publishMetricsRef.current = publishMetrics;
  const wsRef = useRef<WebSocket | null>(null);
  const wsInstanceRef = useRef(0);
  const lineIdRef = useRef(0);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const isUnmountedRef = useRef(false);
  const cachedTokenRef = useRef<{ token: string; socket: string } | null>(null);

  const addLine = useCallback((text: string, variant: ConsoleLine["variant"] = "info") => {
    lineIdRef.current += 1;
    setLines((prev) => {
      const next = [...prev, { id: lineIdRef.current, timestamp: formatTimestamp(), text, variant }];
      return next.length > 2000 ? next.slice(-1500) : next;
    });
  }, []);

  const connect = useCallback(async () => {
    if (isUnmountedRef.current) return;

    wsInstanceRef.current += 1;
    const instanceId = wsInstanceRef.current;

    try {
      let token: string;
      let socketUrl: string;

      if (reconnectAttemptsRef.current > 0 && cachedTokenRef.current) {
        token = cachedTokenRef.current.token;
        socketUrl = cachedTokenRef.current.socket;
      } else {
        const res = await fetch(`/api/servers/${serverId}/ws`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const body = await res.json();
        token = body?.data?.token;
        socketUrl = body?.data?.socket;

        if (!token || !socketUrl) throw new Error("Missing token or socket URL");

        cachedTokenRef.current = { token, socket: socketUrl };
      }

      if (wsInstanceRef.current !== instanceId) return;

      const ws = new WebSocket(socketUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({ event: "auth", args: [token] }));
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          const { event: evt, args } = msg;

          switch (evt) {
            case "auth success": {
              reconnectAttemptsRef.current = 0;
              setConnectionState("connected");
              addLine("[System] Connected to server console", "system");
              break;
            }

            case "console output": {
              const raw = stripAnsi(args?.[0] || "");
              raw.split("\n").forEach((line: string) => {
                const trimmed = line.trimEnd();
                if (trimmed) addLine(trimmed, "info");
              });
              break;
            }

            case "stats": {
              try {
                const payload: PteroStatsPayload = JSON.parse(args?.[0] || "{}");
                setStats({
                  cpu: payload.cpu_absolute ?? 0,
                  memory: payload.memory_bytes ?? 0,
                  memoryMax: payload.memory_limit_bytes ?? 0,
                  disk: payload.disk_bytes ?? 0,
                  diskMax: 0,
                  networkRx: payload.network?.rx_bytes ?? 0,
                  networkTx: payload.network?.tx_bytes ?? 0,
                  uptime: payload.uptime ?? 0,
                });

                publishMetricsRef.current({
                  cpu: payload.cpu_absolute ?? 0,
                  memory: payload.memory_bytes ?? 0,
                  memoryMax: payload.memory_limit_bytes ?? 0,
                  disk: payload.disk_bytes ?? 0,
                  diskMax: 0,
                  networkRx: payload.network?.rx_bytes ?? 0,
                  networkTx: payload.network?.tx_bytes ?? 0,
                  uptime: payload.uptime ?? 0,
                });

                if (payload.state) {
                  setStatus(payload.state as ServerStatus);
                }
              } catch {
                // stats parse failed, ignore
              }
              break;
            }

            case "status": {
              const state = args?.[0];
              if (state) {
                setStatus(state as ServerStatus);
                addLine(`[System] Server ${state}`, "system");
              }
              break;
            }

            case "daemon message": {
              addLine(`[Daemon] ${args?.[0] || ""}`, "warn");
              break;
            }

            case "token expiring": {
              fetch(`/api/servers/${serverId}/ws`)
                .then((r) => r.json())
                .then((b) => {
                  const newToken = b?.data?.token;
                  if (newToken && ws.readyState === WebSocket.OPEN) {
                    cachedTokenRef.current = { token: newToken, socket: socketUrl };
                    ws.send(JSON.stringify({ event: "auth", args: [newToken] }));
                  }
                })
                .catch(() => {});
              break;
            }

            case "token expired": {
              cachedTokenRef.current = null;
              addLine("[System] Connection expired, reconnecting...", "warn");
              ws.close();
              break;
            }
          }
        } catch {
          // message parse failed
        }
      };

      ws.onclose = () => {
        wsRef.current = null;
        if (isUnmountedRef.current) return;
        if (wsInstanceRef.current !== instanceId) return;
        setConnectionState("reconnecting");
        reconnectAttemptsRef.current += 1;
        const delay = Math.min(1000 * 2 ** reconnectAttemptsRef.current, 30000);
        addLine(`[System] Disconnected. Reconnecting in ${Math.round(delay / 1000)}s...`, "warn");
        reconnectTimerRef.current = setTimeout(connect, delay);
      };

      ws.onerror = () => {
        ws.close();
      };
    } catch {
      if (isUnmountedRef.current) return;
      setConnectionState("disconnected");
      reconnectAttemptsRef.current += 1;
      const delay = Math.min(1000 * 2 ** reconnectAttemptsRef.current, 30000);
      reconnectTimerRef.current = setTimeout(connect, delay);
    }
  }, [serverId, addLine]);

  useEffect(() => {
    isUnmountedRef.current = false;
    connect();

    return () => {
      isUnmountedRef.current = true;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      wsRef.current?.close();
    };
  }, [connect]);

  const sendCommand = useCallback(
    (cmd: string) => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ event: "send command", args: [cmd] }));
        return;
      }

      addLine(`> ${cmd}`, "command");

      fetch(`/api/servers/${serverId}/command`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd }),
      }).catch(() => {});
    },
    [serverId, addLine]
  );

  const sendPowerSignal = useCallback(
    async (signal: PowerSignal) => {
      try {
        const res = await fetch(`/api/servers/${serverId}/power`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ signal }),
        });

        if (res.ok) {
          addLine(`[System] Power action ${signal} sent`, "system");
        } else {
          const err = await res.json();
          addLine(`[System] Power action failed: ${err.error}`, "error");
        }
      } catch {
        addLine(`[System] Network error during power action`, "error");
      }
    },
    [serverId, addLine]
  );

  return {
    lines,
    stats,
    status,
    connectionState,
    sendCommand,
    sendPowerSignal,
  };
}
