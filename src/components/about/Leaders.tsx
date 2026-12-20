"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LEADERS } from "@/lib/leaders";
import { cn } from "@/lib/cn";

const OUT_MS = 250;

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.75h4v11H3zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.65-1.61-2.65-1.62 0-1.87 1.26-1.87 2.56v4.93h-4z"
      />
    </svg>
  );
}

const navBtn =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-card border border-white/45 bg-transparent px-4 font-cond text-[15px] font-semibold tracking-[.02em] text-white hover:bg-white/10 max-sm:px-3";

/** Leader cards plus the bio drawer (native dialog). Deep link: /about?leader=<slug>. */
export function Leaders() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"" | "in" | "out">("");
  const [swapping, setSwapping] = useState(false);
  const outT = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = useCallback((i: number, from?: HTMLElement | null) => {
    const d = ref.current;
    if (!d) return;
    clearTimeout(outT.current);
    setIdx(i);
    if (d.open) {
      setPhase("in");
      return;
    }
    opener.current = from ?? (document.activeElement as HTMLElement);
    setPhase("");
    d.showModal();
    document.body.classList.add("overflow-hidden");
    d.querySelector<HTMLElement>("[data-ld-close]")?.focus({ preventScroll: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("in");
    else requestAnimationFrame(() => requestAnimationFrame(() => setPhase("in")));
  }, []);

  const close = useCallback(() => {
    const d = ref.current;
    if (!d?.open) return;
    const fin = () => {
      d.close();
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fin();
    setPhase("out");
    outT.current = setTimeout(fin, OUT_MS + 60);
  }, []);

  const swap = (step: number) => {
    const next = (idx + step + LEADERS.length) % LEADERS.length;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setIdx(next);
    setSwapping(true);
    setTimeout(() => {
      setIdx(next);
      setSwapping(false);
    }, 130);
  };

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      setPhase("");
      document.body.classList.remove("overflow-hidden");
      const url = new URL(location.href);
      if (url.searchParams.has("leader")) {
        url.searchParams.delete("leader");
        history.replaceState(history.state, "", url);
      }
      opener.current?.focus({ preventScroll: true });
    };
    const onCancel = (e: Event) => {
      e.preventDefault();
      close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("cancel", onCancel);
    const slug = new URLSearchParams(location.search).get("leader");
    const i = LEADERS.findIndex((l) => l.slug === slug);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (i > -1) {
      const btn = document.querySelector<HTMLElement>(`[data-leader-open="${slug}"]`);
      t = setTimeout(() => open(i, btn), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 460);
    }
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("cancel", onCancel);
      clearTimeout(t);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open, close]);

  const L = LEADERS[idx];
  const stage = "transition-[opacity,transform] duration-[260ms,360ms] ease-[ease-out,cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none";
  const shown = phase === "in" || phase === "out";

  return (
    <>
      <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
        {LEADERS.map((l, i) => (
          <li
            key={l.slug}
            id={`leader-${l.slug}`}
            className="rv group relative flex flex-col overflow-hidden rounded-card border border-card-line bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[3px] hover:border-ink hover:shadow-[0_14px_34px_rgba(26,26,26,.12)] focus-within:border-ink motion-reduce:hover:translate-y-0"
          >
            <figure className="m-0 aspect-[4/5] overflow-hidden bg-[#e6e4e1]">
              <Image src={l.img} alt="" width={720} height={900} sizes="(max-width: 767px) 92vw, 362px" className="block size-full object-cover" />
            </figure>
            <div className="relative px-[22px] pt-5 pb-[18px]">
              <h3 id={`lc-${l.slug}`} className="m-0 text-h3">
                {l.name}
              </h3>
              <p className="mt-1.5 mb-0 font-cond text-[13px] leading-[1.6] font-semibold tracking-[.02em] text-red">{l.role}</p>
              {l.linkedin ? (
                <a href={l.linkedin} target="_blank" rel="noopener" className="relative z-10 mt-2 inline-flex size-11 items-center justify-center">
                  <LinkedInIcon className="size-5" />
                  <span className="sr-only">{l.name} on LinkedIn (opens in a new tab)</span>
                </a>
              ) : (
                <span className="ph-tag mt-2">LinkedIn URL TBD</span>
              )}
            </div>
            <button
              type="button"
              data-leader-open={l.slug}
              aria-haspopup="dialog"
              onClick={(e) => open(i, e.currentTarget)}
              className="mt-auto flex min-h-14 cursor-pointer items-center justify-between gap-3 border-t border-card-line bg-paper px-[22px] py-4 text-left font-cond text-base font-semibold tracking-[.02em] text-ink after:absolute after:inset-0 group-hover:bg-soft"
            >
              Read bio<span className="sr-only">: {l.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-modal="true"
        aria-labelledby="ld-name"
        className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
      >
        <div
          aria-hidden="true"
          onClick={close}
          className={cn(
            "absolute inset-0 bg-[rgb(12_12_12/.66)] transition-opacity motion-reduce:transition-none",
            phase === "in" ? "opacity-100 duration-[380ms] ease-[cubic-bezier(.22,1,.36,1)]" : "opacity-0 duration-[250ms] ease-in",
          )}
        />
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 flex w-[min(520px,100%)] flex-col overflow-hidden bg-ink shadow-[-20px_0_50px_rgba(0,0,0,.35)] transition-transform motion-reduce:transition-none",
            "max-[639px]:top-auto max-[639px]:left-0 max-[639px]:max-h-[88dvh] max-[639px]:w-full max-[639px]:rounded-t-card max-[639px]:shadow-[0_-20px_50px_rgba(0,0,0,.35)]",
            phase === "in"
              ? "translate-0 duration-400 ease-[cubic-bezier(.22,1,.36,1)]"
              : "translate-x-full duration-[250ms] ease-[cubic-bezier(.4,0,1,1)] max-[639px]:translate-x-0 max-[639px]:translate-y-full",
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between gap-4 border-b border-white/14 py-3.5 pr-[18px] pl-7 max-[639px]:py-2.5 max-[639px]:pr-3 max-[639px]:pl-5",
              stage,
              shown ? "translate-y-0 opacity-100 delay-[90ms]" : "translate-y-2.5 opacity-0",
            )}
          >
            <p className="m-0 font-cond text-[18px] leading-[1.3] font-semibold tracking-[.02em] text-[#c9c6c1]">Our leadership</p>
            <button type="button" data-ld-close onClick={close} className={cn(navBtn, "px-3.5")}>
              <svg className="size-3.5" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
              Close
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-7 max-[639px]:p-5">
            <div
              className={cn(
                stage,
                swapping ? "translate-y-1 opacity-0 duration-[130ms] ease-in" : shown ? "translate-y-0 opacity-100 delay-[140ms]" : "translate-y-2.5 opacity-0",
              )}
            >
              <div className="grid grid-cols-[132px_1fr] items-center gap-5 max-[639px]:grid-cols-[96px_1fr] max-[639px]:gap-4">
                <figure className="m-0 aspect-[4/5] overflow-hidden rounded-card bg-[#e6e4e1]">
                  <Image src={L.img} alt="" width={720} height={900} sizes="132px" className="block size-full object-cover" />
                </figure>
                <div>
                  <h2 id="ld-name" className="m-0 text-[2.76rem] leading-none">
                    {L.name}
                  </h2>
                  <p className="mt-2 mb-0 font-cond text-[13px] leading-[1.6] font-semibold tracking-[.02em] text-white before:mb-2.5 before:block before:h-[3px] before:w-7 before:bg-red">
                    {L.role}
                  </p>
                  {L.linkedin ? (
                    <a href={L.linkedin} target="_blank" rel="noopener" className={cn(navBtn, "mt-3 px-3.5")}>
                      <LinkedInIcon className="size-[18px]" />
                      <span>LinkedIn profile</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="review-only mt-3 mb-0">
                      <span className="ph-tag">LinkedIn URL TBD</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-[26px] border-t border-white/14 pt-[22px]">
                {L.bio.map((p) => (
                  <p key={p} className="mb-3.5 text-[1.0625rem] leading-[1.65] text-soft">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center justify-between gap-3 border-t border-white/14 px-[18px] py-3.5 max-[639px]:p-3",
              stage,
              shown ? "translate-y-0 opacity-100 delay-[190ms]" : "translate-y-2.5 opacity-0",
            )}
          >
            <button type="button" onClick={() => swap(-1)} className={navBtn}>
              Previous<span className="sr-only"> leader</span>
            </button>
            <p aria-live="polite" className="m-0 text-[15px] font-bold text-soft tabular-nums">
              {idx + 1} of {LEADERS.length}
            </p>
            <button type="button" onClick={() => swap(1)} className={cn(navBtn, "border-red bg-red hover:border-red-dk hover:bg-red-dk")}>
              Next<span className="sr-only"> leader</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
