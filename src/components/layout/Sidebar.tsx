"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useServerMetrics } from "@/providers/ServerMetricsProvider";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import type { ServerListItem } from "@/lib/ptero/types";
import { mockServers } from "@/lib/msw/data/servers";

interface SidebarProps {
  serverId?: string;
}

const navItems = [
  { key: "console", icon: "M8 5v14l11-7z", href: "/console" },
  { key: "plugins", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", href: "/plugins" },
  { key: "mods", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", href: "/mods" },
  { key: "modpacks", icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4", href: "/modpacks" },
  { key: "resourcepacks", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z", href: "/resourcepacks" },
  { key: "addons", icon: "M13 10V3L4 14h7v7l9-11h-7z", href: "/addons" },
];

const secondaryNavItems = [
  { key: "eggChanger", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15", href: "/egg-changer" },
  { key: "files", icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z", href: "/files" },
  { key: "databases", icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4", href: "/databases" },
  { key: "schedules", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", href: "/schedules" },
  { key: "users", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", href: "/users" },
  { key: "backups", icon: "M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4", href: "/backups" },
  { key: "network", icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0", href: "/network" },
  { key: "startup", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", href: "/startup" },
];

function NavSection({ items, serverId, t }: { items: typeof navItems; serverId: string; t: (key: string) => string }) {
  const pathname = usePathname();
  const locale = useParams().locale as string;

  return (
    <ul className="space-y-1">
      {items.map((item) => {
        const href = `/${locale}/servers/${serverId}${item.href}`;
        const isActive = pathname.includes(item.href);
        return (
          <li key={item.key}>
            <Link
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-alt"
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {t(`sidebar.${item.key}`)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar({ serverId }: SidebarProps) {
  const t = useTranslations();
  const { user, logout } = useAuth();
  const router = useRouter();
  const locale = useParams().locale as string;

  const { data: serverList } = useQuery<{ servers: ServerListItem[] }>({
    queryKey: ["servers"],
    queryFn: async () => {
      const res = await fetch("/api/servers");
      if (!res.ok) throw new Error("Failed to fetch servers");
      return res.json();
    },
    staleTime: 30_000,
  });

  const servers =
    serverList?.servers && serverList.servers.length > 0
      ? serverList.servers
      : mockServers.map((s) => ({ uuid: s.uuid, identifier: s.identifier, name: s.name, description: s.description || "", limits: s.limits, feature_limits: s.feature_limits, is_owner: s.is_owner } as ServerListItem));

  const initialServer = serverId || (servers[0]?.uuid || "");
  const [selectedServer, setSelectedServer] = useState(initialServer);

  useEffect(() => {
    if (serverId) setSelectedServer(serverId);
    else if (!selectedServer && servers.length > 0) {
      const firstUuid = servers[0].uuid;
      setSelectedServer(firstUuid);
      router.push(`/${locale}/servers/${firstUuid}/console`);
    }
  }, [serverId, selectedServer, servers, locale, router]);

  const activeServerId = serverId || selectedServer;

  const liveStats = useServerMetrics(activeServerId);
  const memoryPct = liveStats.memoryMax > 0
    ? Math.round((liveStats.memory / liveStats.memoryMax) * 100)
    : 0;

  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-60 shrink-0 h-screen flex flex-col bg-sidebar border-r border-border"
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <img src="/logo-nyx.jpg" alt="NYX Hosting" className="w-8 h-8 rounded-lg object-cover" />
          <h1 className="text-lg font-bold text-text-primary tracking-tight">
            NYX Hosting
          </h1>
        </div>

        <select
          value={selectedServer}
          onChange={(e) => {
            const v = e.target.value;
            setSelectedServer(v);
            router.push(`/${locale}/servers/${v}/console`);
          }}
          className="mt-3 w-full bg-surface-alt text-text-primary text-sm rounded-lg px-3 py-2 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {servers.map((s) => (
            <option key={s.uuid} value={s.uuid}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="px-4 py-3 border-b border-border">
        <div className="flex justify-between text-xs text-text-muted mb-1">
          <span>RAM</span>
          <span>{memoryPct}%</span>
        </div>
        <div className="w-full h-1.5 bg-surface-alt rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${memoryPct}%` }}
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        <NavSection items={navItems} serverId={activeServerId} t={t} />

        <div className="pt-4 border-t border-border">
          <p className="px-3 mb-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
            {t("sidebar.servers")}
          </p>
          <NavSection items={secondaryNavItems} serverId={activeServerId} t={t} />
        </div>
      </nav>

      <div className="p-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm text-text-muted truncate">{user?.username}</span>
        </div>
        <button
          onClick={logout}
          className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-surface-alt transition-colors"
          title={t("sidebar.logout")}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </motion.aside>
  );
}
