import { motion } from "framer-motion";

interface EggCardProps {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryLabel: string;
  onSelect: (id: string) => void;
}

const categoryColors: Record<string, string> = {
  "java-plugin": "bg-blue-600/20 text-blue-400 border-blue-600/30",
  "java-modded": "bg-purple-600/20 text-purple-400 border-purple-600/30",
  "java-modpack": "bg-green-600/20 text-green-400 border-green-600/30",
  "java-hybrid": "bg-orange-600/20 text-orange-400 border-orange-600/30",
  bedrock: "bg-cyan-600/20 text-cyan-400 border-cyan-600/30",
  crossplay: "bg-emerald-600/20 text-emerald-400 border-emerald-600/30",
  proxy: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
};

export function EggCard({ id, name, description, category, categoryLabel, onSelect }: EggCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      className="bg-surface border border-border rounded-xl p-5 hover:border-primary/50 transition-colors group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-text-primary font-semibold text-sm">{name}</h3>
        </div>
        <span
          className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${categoryColors[category] || "bg-gray-600/20 text-gray-400 border-gray-600/30"}`}
        >
          {categoryLabel}
        </span>
      </div>
      <p className="text-text-muted text-xs leading-relaxed line-clamp-3 mb-4">
        {description}
      </p>
      <button
        onClick={() => onSelect(id)}
        className="w-full py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors"
      >
        Ganti Egg
      </button>
    </motion.div>
  );
}
