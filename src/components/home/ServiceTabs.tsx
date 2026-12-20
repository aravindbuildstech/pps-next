"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Panel = { id: string; tab: ReactNode; body: ReactNode };

/**
 * Services tabs (WAI-ARIA tabs, automatic activation). From 768px: tablist with Left/Right/Home/End, one panel shown.
 * Below 768px: no tab roles, every panel shows as its own section. #svc-* in the URL opens that tab.
 */
export function ServiceTabs({ panels, labelledBy }: { panels: Panel[]; labelledBy: string }) {
  const [cur, setCur] = useState(panels[0]?.id);
  const [desk, setDesk] = useState(false);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const mq = matchMedia("(min-width:768px)");
    const set = () => setDesk(mq.matches);
    set();
    mq.addEventListener("change", set);
    const fromHash = () => {
      const id = location.hash.slice(1);
      if (panels.some((p) => p.id === id)) setCur(id);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => {
      mq.removeEventListener("change", set);
      removeEventListener("hashchange", fromHash);
    };
  }, [panels]);

  const onKey = (e: React.KeyboardEvent) => {
    if (!desk) return;
    const i = panels.findIndex((p) => p.id === cur);
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % panels.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + panels.length) % panels.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = panels.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setCur(panels[n].id);
    refs.current[panels[n].id]?.focus();
  };

  return (
    <div>
      <div
        role={desk ? "tablist" : undefined}
        aria-labelledby={labelledBy}
        onKeyDown={onKey}
        className="mb-1 hidden flex-wrap gap-1 border-b border-card-line md:flex"
      >
        {panels.map((p) => {
          const on = p.id === cur;
          return (
            <button
              key={p.id}
              ref={(el) => {
                refs.current[p.id] = el;
              }}
              type="button"
              id={`tab-${p.id}`}
              role={desk ? "tab" : undefined}
              aria-selected={desk ? on : undefined}
              aria-controls={desk ? p.id : undefined}
              tabIndex={desk ? (on ? 0 : -1) : undefined}
              onClick={() => setCur(p.id)}
              className={cn(
                "-mb-px min-h-12 cursor-pointer rounded-t-card border-0 border-b-3 border-transparent px-4 py-2.5 font-cond text-base leading-[1.2] font-semibold text-muted hover:bg-paper/50 hover:text-ink focus-visible:-outline-offset-3",
                on && "border-red bg-paper text-ink hover:bg-paper",
              )}
            >
              {p.tab}
            </button>
          );
        })}
      </div>
      {panels.map((p) => (
        <div
          key={p.id}
          id={p.id}
          role={desk ? "tabpanel" : undefined}
          aria-labelledby={desk ? `tab-${p.id}` : undefined}
          tabIndex={desk ? 0 : undefined}
          hidden={desk && p.id !== cur}
          className="border-t border-card-line pt-8 pb-2 first-of-type:border-t md:border-t-0 md:first-of-type:border-t-0 min-[960px]:grid min-[960px]:grid-cols-2 min-[960px]:items-start min-[960px]:gap-x-14 max-md:mb-6"
        >
          <p className="mb-1.5 font-cond text-base leading-[1.3] font-semibold text-red-dk md:hidden">{p.tab}</p>
          {p.body}
        </div>
      ))}
    </div>
  );
}
