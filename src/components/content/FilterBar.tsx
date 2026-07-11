"use client";

const minecraftVersions = [
  "1.21.4",
  "1.21.3",
  "1.21",
  "1.20.6",
  "1.20.4",
  "1.20.1",
  "1.19.4",
  "1.19.2",
  "1.18.2",
  "1.17.1",
  "1.16.5",
  "1.12.2",
  "1.8.9",
];

interface FilterBarProps {
  version: string;
  sort: string;
  onVersionChange: (v: string) => void;
  onSortChange: (s: string) => void;
  showInstalledToggle?: boolean;
  installedOnly?: boolean;
  onInstalledToggle?: () => void;
}

const sortOptions = [
  { value: "relevance", label: "Relevansi" },
  { value: "downloads", label: "Downloads" },
  { value: "newest", label: "Terbaru" },
];

export function FilterBar({
  version,
  sort,
  onVersionChange,
  onSortChange,
  showInstalledToggle,
  installedOnly,
  onInstalledToggle,
}: FilterBarProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <select
        value={version}
        onChange={(e) => onVersionChange(e.target.value)}
        className="px-3 py-2 text-sm bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="">Semua Versi</option>
        {minecraftVersions.map((v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3 py-2 text-sm bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {showInstalledToggle && (
        <label className="flex items-center gap-2 text-sm text-text-muted cursor-pointer select-none">
          <input
            type="checkbox"
            checked={installedOnly}
            onChange={onInstalledToggle}
            className="w-4 h-4 rounded border-border bg-surface-alt text-primary focus:ring-primary"
          />
          Terpasang
        </label>
      )}
    </div>
  );
}
