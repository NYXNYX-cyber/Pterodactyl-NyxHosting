"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { SearchBar } from "./SearchBar";
import { FilterBar } from "./FilterBar";
import { ContentGrid } from "./ContentGrid";
import { Pagination } from "./Pagination";
import { DetailPanel } from "./DetailPanel";
import { useToast } from "../ui/Toast";
import type { ContentCardData } from "./ContentCard";
import type { DetailPlugin } from "./DetailPanel";

export interface ContentStoreConfig {
  ns: string;
  projectType: "plugin" | "mod" | "modpack" | "resourcepack" | "addon";
}

interface SearchHit {
  slug: string;
  title: string;
  description: string;
  author: string;
  icon_url: string;
  downloads: number;
  follows: number;
  date_modified: string;
  categories: string[];
}

interface SearchResponse {
  hits: SearchHit[];
  offset: number;
  limit: number;
  total_hits: number;
}

const PAGE_SIZE = 12;

function buildFacets(projectType: string, version: string): string {
  const parts: string[][] = [[`project_type:${projectType}`]];
  if (version) parts.push([`versions:${version}`]);
  return JSON.stringify(parts);
}

export function ContentStore({ serverId, config }: { serverId: string; config: ContentStoreConfig }) {
  const t = useTranslations();
  const pt = useTranslations(config.ns);
  const { addToast } = useToast();

  const [query, setQuery] = useState("");
  const [version, setVersion] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [installedOnly, setInstalledOnly] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [installStates, setInstallStates] = useState<Record<string, "idle" | "installing" | "success" | "error">>({});

  const facets = buildFacets(config.projectType, version);
  const searchParams = new URLSearchParams({
    query,
    facets,
    offset: String((page - 1) * PAGE_SIZE),
    limit: String(PAGE_SIZE),
    index: sort,
  });

  const { data: searchData, isLoading } = useQuery<SearchResponse>({
    queryKey: [config.projectType, query, version, sort, page],
    queryFn: async () => {
      const res = await fetch(`/api/content/search?${searchParams}`);
      if (!res.ok) throw new Error("Search failed");
      return res.json();
    },
  });

  const { data: detailData } = useQuery<DetailPlugin | null>({
    queryKey: [`${config.projectType}-detail`, selectedSlug],
    queryFn: async () => {
      if (!selectedSlug) return null;
      const [projectRes, versionRes] = await Promise.all([
        fetch(`/api/content/project?slug=${encodeURIComponent(selectedSlug)}`),
        fetch(`/api/content/project?slug=${encodeURIComponent(selectedSlug)}&type=versions`),
      ]);
      if (!projectRes.ok) throw new Error("Failed to fetch");
      const project = await projectRes.json();
      const versions = await versionRes.json();
      return {
        slug: project.slug,
        title: project.title,
        description: project.description,
        body: project.body,
        author: project.author,
        iconUrl: project.icon_url,
        downloads: project.downloads,
        follows: project.follows,
        updatedAt: project.date_modified,
        categories: project.categories,
        versions: versions.map((v: Record<string, unknown>) => ({
          id: v.id as string,
          name: v.name as string,
          gameVersions: v.game_versions as string[],
          loaders: v.loaders as string[],
        })),
      };
    },
    enabled: !!selectedSlug,
  });

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    setPage(1);
  }, []);

  const handleInstall = useCallback(
    async (versionId: string) => {
      if (!selectedSlug || !detailData) return;
      setInstallStates((prev) => ({ ...prev, [selectedSlug]: "installing" }));

      try {
        const selectedVer = detailData.versions.find((v) => v.id === versionId);
        const filename = `${detailData.title}-${selectedVer?.name || versionId}.jar`;

        const downloadRes = await fetch(
          `/api/content/project?slug=${encodeURIComponent(selectedSlug)}&type=versions`
        );
        const versions = await downloadRes.json();
        const ver = Array.isArray(versions)
          ? versions.find((v: { id: string }) => v.id === versionId)
          : null;

        const downloadUrl = ver?.files?.[0]?.url;
        if (!downloadUrl) throw new Error("No download URL found");

        const installRes = await fetch(`/api/servers/${serverId}/install`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: downloadUrl,
            filename,
            directory: config.projectType === "plugin" ? "plugins" : config.projectType === "mod" ? "mods" : "",
          }),
        });

        if (!installRes.ok) throw new Error("Install failed");

        setInstallStates((prev) => ({ ...prev, [selectedSlug]: "success" }));
        addToast(pt("successInstall"), "success");
      } catch {
        setInstallStates((prev) => ({ ...prev, [selectedSlug]: "error" }));
        addToast(pt("failedInstall"), "error");
      }
    },
    [selectedSlug, detailData, serverId, config.projectType, addToast, pt]
  );

  const hits = searchData?.hits || [];
  const totalPages = searchData ? Math.ceil(searchData.total_hits / PAGE_SIZE) : 0;

  let cards: ContentCardData[] = hits.map((h) => ({
    slug: h.slug,
    title: h.title,
    description: h.description,
    author: h.author,
    iconUrl: h.icon_url,
    downloads: h.downloads,
    follows: h.follows,
    updatedAt: h.date_modified,
    categories: h.categories,
    installed: installStates[h.slug] === "success",
  }));

  if (installedOnly) cards = cards.filter((c) => c.installed);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-lg font-bold text-text-primary">{pt("title")}</h2>
        <div className="flex items-center gap-3 flex-wrap">
          <SearchBar onSearch={handleSearch} placeholder={pt("searchPlaceholder")} />
          <FilterBar
            version={version}
            sort={sort}
            onVersionChange={(v) => { setVersion(v); setPage(1); }}
            onSortChange={(s) => { setSort(s); setPage(1); }}
            showInstalledToggle
            installedOnly={installedOnly}
            onInstalledToggle={() => setInstalledOnly(!installedOnly)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <ContentGrid
          items={cards}
          onCardClick={setSelectedSlug}
          emptyMessage={query ? pt("emptySearch") : pt("empty")}
        />
      )}

      <Pagination current={page} total={totalPages} onPageChange={setPage} />

      <DetailPanel
        plugin={detailData || null}
        onClose={() => setSelectedSlug(null)}
        onInstall={handleInstall}
        installState={selectedSlug ? installStates[selectedSlug] || "idle" : "idle"}
      />
    </motion.div>
  );
}
