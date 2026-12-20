"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Spec } from "@/lib/units";

/** "Specs at a glance" disclosure. `wideOpen` opens it from 1100px (the wide load bank rows); `open` forces it (linked card). */
export function Specs({ specs, label, open: forced, wideOpen, className }: { specs: Spec[]; label: ReactNode; open?: boolean; wideOpen?: boolean; className?: string }) {
  const id = useId();
  const [open, setOpen] = useState(!!forced);
  useEffect(() => {
    // Screen width is only known in the browser, after hydration, so this sync belongs in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (forced || (wideOpen && window.matchMedia("(min-width:1100px)").matches)) setOpen(true);
  }, [forced, wideOpen]);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex min-h-11 items-center gap-2 border-b-2 border-transparent p-0 font-cond text-[15px] font-semibold tracking-[.02em] hover:text-red",
          wideOpen && "min-[1100px]:col-[more] min-[1100px]:row-[more] min-[1100px]:mb-1 min-[1100px]:min-h-8",
          className,
        )}
      >
        Specs at a glance<span className="sr-only">: {label}</span>
        <svg aria-hidden="true" className={cn("size-3 transition-transform duration-200", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 12 12">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      <dl id={id} hidden={!open} className={cn("mt-1.5 mb-0 border-t border-line-lt", wideOpen && "min-[1100px]:col-[spec] min-[1100px]:row-[spec]")}>
        {specs.map(([dt, dd]) => (
          <div key={dt} className="grid grid-cols-[112px_1fr] gap-3 border-b border-line-lt py-2 text-sm leading-[1.6]">
            <dt className="font-cond font-bold tracking-[.02em] text-muted">{dt}</dt>
            <dd className="m-0">{dd}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
