export interface ConsoleLine {
  id: number;
  timestamp: string;
  text: string;
  variant: "info" | "warn" | "error" | "command" | "system" | "chat";
}

export interface ServerStats {
  cpu: number;
  memory: number;
  memoryMax: number;
  disk: number;
  diskMax: number;
  networkRx: number;
  networkTx: number;
  uptime: number;
}

export type ServerStatus = "offline" | "starting" | "running" | "stopping";

export type ConnectionState = "connected" | "reconnecting" | "disconnected";

export type PowerSignal = "start" | "stop" | "restart" | "kill";
