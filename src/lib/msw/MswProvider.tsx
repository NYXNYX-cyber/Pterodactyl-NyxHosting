"use client";

import { useEffect, useState } from "react";

export function MswProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (process.env.NODE_ENV === "development") {
        try {
          const { worker } = await import("../msw/browser");
          await worker.start({ onUnhandledRequest: "bypass" });
        } catch {
          console.warn("MSW worker not available, continuing without mock service");
        }
      }
      setReady(true);
    };
    init();
  }, []);

  if (!ready) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-text-muted text-sm">Memuat panel...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
