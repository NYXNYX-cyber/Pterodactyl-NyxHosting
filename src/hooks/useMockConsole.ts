"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { mockServers } from "@/lib/msw/data/servers";
import type {
  ConsoleLine,
  ServerStats,
  ServerStatus,
  ConnectionState,
} from "@/types/console";

interface UseMockConsoleReturn {
  lines: ConsoleLine[];
  stats: ServerStats;
  status: ServerStatus;
  connectionState: ConnectionState;
  sendCommand: (cmd: string) => void;
  setPowerState: (s: ServerStatus) => void;
  reconnect: () => void;
  clearLines: () => void;
}

let lineId = 0;
function nextId() {
  return ++lineId;
}

function now() {
  return new Date().toLocaleTimeString("id-ID", { hour12: false });
}

const startupLines: ConsoleLine[] = [
  { id: nextId(), timestamp: now(), text: "Starting minecraft server version 1.21", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Loading server properties", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Default game type: SURVIVAL", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Generating keypair", variant: "system" },
  { id: nextId(), timestamp: now(), text: "Starting Minecraft server on *:25565", variant: "system" },
  { id: nextId(), timestamp: now(), text: "Using epoll channel type", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Preparing level \"world\"", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Preparing start region for dimension minecraft:overworld", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Time elapsed: 4523 ms", variant: "info" },
  { id: nextId(), timestamp: now(), text: "Done (12.543s)! For help, type \"help\"", variant: "system" },
];

const idleMessages: { text: string; variant: ConsoleLine["variant"] }[] = [
  { text: "Steve joined the game", variant: "system" },
  { text: "Alex joined the game", variant: "system" },
  { text: "<Steve> hello everyone", variant: "chat" },
  { text: "<Alex> hey! anyone need diamonds?", variant: "chat" },
  { text: "Steve has made the advancement [Stone Age]", variant: "system" },
  { text: "Alex has made the advancement [Getting an Upgrade]", variant: "system" },
  { text: "<Steve> found a village near spawn", variant: "chat" },
  { text: "Villager at 128 64 -340: Hrrrm", variant: "info" },
  { text: "Steve fell from a high place", variant: "warn" },
  { text: "<Alex> lol be careful", variant: "chat" },
  { text: "Alex has made the advancement [Diamonds!]", variant: "system" },
  { text: "<Steve> nice, share some", variant: "chat" },
  { text: "Autosave started", variant: "info" },
  { text: "Saved the game (243ms)", variant: "info" },
  { text: "<Alex> building a farm near the river", variant: "chat" },
  { text: "Steve has made the advancement [Iron Age]", variant: "system" },
  { text: "<Steve> anyone have blaze rods?", variant: "chat" },
  { text: "Can't keep up! Is the server overloaded? Running 2850ms behind.", variant: "warn" },
  { text: "<Alex> trading with villagers rn", variant: "chat" },
  { text: "<Steve> tp to me, found a stronghold!", variant: "chat" },
];

function generateStats(currentStatus: ServerStatus): ServerStats {
  if (currentStatus === "offline") {
    return { cpu: 0, memory: 0, memoryMax: 4096 * 1024 * 1024, disk: 4294967296, diskMax: 10240 * 1024 * 1024, networkRx: 0, networkTx: 0, uptime: 0 };
  }
  const baseCpu = 30 + Math.random() * 30;
  const spike = Math.random() > 0.85 ? Math.random() * 40 : 0;
  const memUsed = 1800 + Math.random() * 1200;
  return {
    cpu: Math.min(100, Math.round(baseCpu + spike)),
    memory: Math.round(memUsed * 1024 * 1024),
    memoryMax: 4096 * 1024 * 1024,
    disk: 4294967296 + Math.round(Math.random() * 50000000),
    diskMax: 10240 * 1024 * 1024,
    networkRx: Math.round(Math.random() * 204800 + 10240),
    networkTx: Math.round(Math.random() * 102400 + 5120),
    uptime: 8932000 + Math.floor(Date.now() / 100),
  };
}

export function useMockConsole(serverId: string): UseMockConsoleReturn {
  const [lines, setLines] = useState<ConsoleLine[]>([]);
  const [stats, setStats] = useState<ServerStats>({
    cpu: 0, memory: 0, memoryMax: 4096 * 1024 * 1024, disk: 0, diskMax: 10240 * 1024 * 1024, networkRx: 0, networkTx: 0, uptime: 0,
  });
  const [status, setStatus] = useState<ServerStatus>("offline");
  const [connectionState, setConnectionState] = useState<ConnectionState>("connected");
  const [isBooted, setIsBooted] = useState(false);

  const statusRef = useRef(status);
  const bootedRef = useRef(isBooted);
  const startupIndexRef = useRef(0);
  const idleIndexRef = useRef(0);
  const linesRef = useRef(lines);

  statusRef.current = status;
  bootedRef.current = isBooted;
  linesRef.current = lines;

  const server = mockServers.find((s) => s.uuid === serverId);

  useEffect(() => {
    if (server) {
      setStatus(server.status === "running" ? "offline" : server.status);
    }
  }, [server, serverId]);

  const addLine = useCallback((line: ConsoleLine) => {
    setLines((prev) => [...prev.slice(-200), line]);
  }, []);

  useEffect(() => {
    const logInterval = setInterval(() => {
      const s = statusRef.current;
      const booted = bootedRef.current;

      if (s === "starting") {
        if (startupIndexRef.current < startupLines.length) {
          const line = { ...startupLines[startupIndexRef.current], id: nextId() };
          addLine(line);
          startupIndexRef.current++;
        } else {
          setIsBooted(true);
          setStatus("running");
        }
      } else if (s === "running" && booted) {
        if (Math.random() > 0.3) {
          const msg = idleMessages[idleIndexRef.current % idleMessages.length];
          addLine({
            id: nextId(),
            timestamp: now(),
            text: msg.text,
            variant: msg.variant,
          });
          idleIndexRef.current++;
        }
      }
    }, 800);

    return () => clearInterval(logInterval);
  }, [addLine]);

  useEffect(() => {
    const statsInterval = setInterval(() => {
      const s = statusRef.current;
      if (s === "running" || s === "starting" || s === "stopping") {
        setStats(generateStats(s));
      }
    }, 2000);

    return () => clearInterval(statsInterval);
  }, []);

  const sendCommand = useCallback((cmd: string) => {
    addLine({ id: nextId(), timestamp: now(), text: `> ${cmd}`, variant: "command" });
    setTimeout(() => {
      const responses: Record<string, ConsoleLine> = {
        help: { id: nextId(), timestamp: now(), text: "--- Showing help: /help, /list, /say, /tp, /give, /gamemode ---", variant: "system" },
        list: { id: nextId(), timestamp: now(), text: "There are 2 of a max of 20 players online: Steve, Alex", variant: "system" },
        say: { id: nextId(), timestamp: now(), text: "[Server] " + (cmd.replace(/^say\s*/i, "") || "..."), variant: "chat" },
        tps: { id: nextId(), timestamp: now(), text: "TPS from last 1m, 5m, 15m: 20.0, 19.8, 20.0", variant: "info" },
      };
      const key = Object.keys(responses).find((k) => cmd.toLowerCase().startsWith(k));
      if (key) {
        addLine(responses[key]);
      } else {
        addLine({ id: nextId(), timestamp: now(), text: `Unknown command: "${cmd}". Type "help" for help.`, variant: "error" });
      }
    }, 300);
  }, [addLine]);

  const setPowerState = useCallback((s: ServerStatus) => {
    if (s === "starting") {
      setStatus("starting");
      setIsBooted(false);
      startupIndexRef.current = 0;
      addLine({ id: nextId(), timestamp: now(), text: "*** Starting server... ***", variant: "system" });
    } else if (s === "running") {
      setStatus("running");
      setIsBooted(true);
    } else if (s === "stopping") {
      setStatus("stopping");
      addLine({ id: nextId(), timestamp: now(), text: "*** Stopping server... ***", variant: "system" });
      setTimeout(() => {
        addLine({ id: nextId(), timestamp: now(), text: "All dimensions are saved", variant: "info" });
        addLine({ id: nextId(), timestamp: now(), text: "Server closed", variant: "system" });
        setStatus("offline");
        setIsBooted(false);
        setStats({ cpu: 0, memory: 0, memoryMax: 4096 * 1024 * 1024, disk: 4294967296, diskMax: 10240 * 1024 * 1024, networkRx: 0, networkTx: 0, uptime: 0 });
      }, 2000);
    } else if (s === "offline") {
      setStatus("offline");
      setIsBooted(false);
      setStats({ cpu: 0, memory: 0, memoryMax: 4096 * 1024 * 1024, disk: 4294967296, diskMax: 10240 * 1024 * 1024, networkRx: 0, networkTx: 0, uptime: 0 });
    }
  }, [addLine]);

  const reconnect = useCallback(() => {
    setConnectionState("reconnecting");
    setTimeout(() => setConnectionState("connected"), 1500);
  }, []);

  const clearLines = useCallback(() => {
    setLines([]);
    startupIndexRef.current = 0;
    idleIndexRef.current = 0;
  }, []);

  return { lines, stats, status, connectionState, sendCommand, setPowerState, reconnect, clearLines };
}
