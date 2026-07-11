"use client";

interface FileBreadcrumbProps {
  path: string;
  onNavigate: (path: string) => void;
}

export function FileBreadcrumb({ path, onNavigate }: FileBreadcrumbProps) {
  const segments = path.split("/").filter(Boolean);

  return (
    <div className="flex items-center gap-1 text-sm text-text-muted flex-wrap">
      <button
        onClick={() => onNavigate("/")}
        className="hover:text-text-primary transition-colors"
      >
        /
      </button>
      {segments.map((seg, i) => {
        const segPath = "/" + segments.slice(0, i + 1).join("/");
        const isLast = i === segments.length - 1;
        return (
          <span key={segPath} className="flex items-center gap-1">
            <span className="text-text-muted">/</span>
            {isLast ? (
              <span className="text-text-primary font-medium">{seg}</span>
            ) : (
              <button
                onClick={() => onNavigate(segPath)}
                className="hover:text-text-primary transition-colors"
              >
                {seg}
              </button>
            )}
          </span>
        );
      })}
    </div>
  );
}
