"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { EggCard } from "./EggCard";
import { WarningModal } from "./WarningModal";
import { useToast } from "../ui/Toast";

interface EggData {
  id: string;
  name: string;
  description: string;
  category: string;
  dockerImages: Record<string, string>;
  defaultDocker: string;
  features: string[];
}

interface CategoryInfo {
  key: string;
  label: string;
}

export function EggGrid({ serverId }: { serverId: string }) {
  const t = useTranslations();
  const { addToast } = useToast();

  const [activeCategory, setActiveCategory] = useState<string>("");
  const [selectedEgg, setSelectedEgg] = useState<EggData | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [isChanging, setIsChanging] = useState(false);

  const { data, isLoading } = useQuery<{ serverId: string; eggs: EggData[]; categories: CategoryInfo[] }>({
    queryKey: ["eggs", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/eggs`);
      if (!res.ok) throw new Error("Failed to fetch eggs");
      return res.json();
    },
  });

  const eggs = data?.eggs || [];
  const categories = data?.categories || [];
  const filtered = activeCategory
    ? eggs.filter((e) => e.category === activeCategory)
    : eggs;

  const handleSelect = (eggId: string) => {
    const egg = eggs.find((e) => e.id === eggId);
    if (egg) {
      setSelectedEgg(egg);
      setShowWarning(true);
    }
  };

  const handleConfirm = async () => {
    if (!selectedEgg) return;

    setIsChanging(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/egg`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eggId: selectedEgg.id }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to change egg");
      }

      addToast(`Server berhasil diubah ke ${selectedEgg.name}. Server akan diinstal ulang.`, "success");
      setShowWarning(false);
      setSelectedEgg(null);
    } catch (error) {
      addToast(
        error instanceof Error ? error.message : "Gagal mengganti egg. Server tidak diubah.",
        "error"
      );
    } finally {
      setIsChanging(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-text-primary">Egg Changer</h2>
        <p className="text-sm text-text-muted mt-1">Pilih jenis server yang ingin kamu gunakan.</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setActiveCategory("")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            activeCategory === ""
              ? "bg-primary text-white"
              : "bg-surface-alt text-text-muted hover:text-text-primary"
          }`}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeCategory === cat.key
                ? "bg-primary text-white"
                : "bg-surface-alt text-text-muted hover:text-text-primary"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-text-muted text-sm">Tidak ada egg tersedia untuk kategori ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((egg) => {
            const cat = categories.find((c) => c.key === egg.category);
            return (
              <EggCard
                key={egg.id}
                id={egg.id}
                name={egg.name}
                description={egg.description}
                category={egg.category}
                categoryLabel={cat?.label || egg.category}
                onSelect={handleSelect}
              />
            );
          })}
        </div>
      )}

      <WarningModal
        open={showWarning}
        eggName={selectedEgg?.name || ""}
        onClose={() => setShowWarning(false)}
        onConfirm={handleConfirm}
        isLoading={isChanging}
      />
    </motion.div>
  );
}
