"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals (Bret, Dec 14, 2026), ported from the single-file build. Values from the reference site's Webflow code:
 * 1 Headlines (h2, and any h1 outside a hero): SplitText lines in an overflow-clip mask, yPercent 100 -> 0, 0.54s, stagger .05, power3.out, delay .2.
 * 2 Eyebrows: a soft-edged mask sweeps left to right (no character split), 0.6s, power2.out, delay .15.
 * 3 Card groups (.rv siblings): opacity 0 -> 1, yPercent 10 -> 0, 0.54s, stagger .1, power2.out.
 * 4 Plain fades (paragraphs, figures, images, other .rv blocks): opacity 0 -> 1, 0.45s, delay .2, stagger .15 per parent.
 * Trigger "top 90%", once. Only items fully below the fold are armed, so nothing on screen is ever hidden.
 * Never in the header, footer, dialogs or heroes ([data-hero]). Off under reduced motion. Focus or print shows the final state at once.
 */
export function ScrollReveals() {
  const path = usePathname();

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    let cancelled = false;
    const armed: { els: Element[]; play: (instant: boolean) => void }[] = [];
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      // fonts first (1s fallback) so line breaks are measured once
      await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1000))]);
      await new Promise((r) => setTimeout(r, 60));
      if (cancelled) return;

      const page = document.getElementById("main");
      if (!page) return;
      const EXCL = "header,footer,dialog,.review-only,.sr-only,[hidden],[data-hero],[data-no-reveal]";
      const vh = innerHeight;
      const triggers: ScrollTrigger[] = [];
      const ok = (el: Element | null): el is HTMLElement =>
        !!el && (el as HTMLElement).offsetParent !== null && !el.closest(EXCL) && !el.closest("[data-gs]");
      const below = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.height > 0 && r.top >= vh;
      };
      const clean = (els: Element[]) => {
        gsap.set(els, { clearProps: "opacity,transform,transition,visibility" });
        els.forEach((e) => e.removeAttribute("data-gs"));
      };
      const hide = (els: Element[], extra: gsap.TweenVars = {}) => gsap.set(els, { opacity: 0, transition: "none", ...extra });
      const arm = (els: Element[], build: (end: () => void) => gsap.core.Animation | void) => {
        let done = false;
        let tl: gsap.core.Animation | void;
        els.forEach((e) => e.setAttribute("data-gs", ""));
        const play = (instant: boolean) => {
          if (done) {
            if (instant && tl) tl.progress(1);
            return;
          }
          done = true;
          st.kill();
          if (instant) {
            clean(els);
            return;
          }
          tl = build(() => clean(els));
        };
        const st = ScrollTrigger.create({ trigger: els[0], start: "top 90%", once: true, onEnter: () => play(false) });
        triggers.push(st);
        armed.push({ els, play });
      };

      // 3 card groups
      const groups = new Map<Element, Element[]>();
      page.querySelectorAll(".rv").forEach((e) => {
        if (!ok(e) || e.querySelector("h2,.eyebrow")) return;
        const k = e.parentElement!;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k)!.push(e);
      });
      groups.forEach((all) => {
        if (all.length < 2) return; // a lone item just fades (rule 4)
        const kids = all.filter(below);
        all.forEach((e) => e.setAttribute("data-gs", ""));
        if (!kids.length) {
          all.forEach((e) => e.removeAttribute("data-gs"));
          return;
        }
        hide(kids, { yPercent: 10 });
        arm(kids, (end) => gsap.to(kids, { opacity: 1, yPercent: 0, duration: 0.54, stagger: 0.1, ease: "power2.out", onComplete: end }));
      });

      // 2 eyebrows
      page.querySelectorAll(".eyebrow").forEach((e) => {
        if (!ok(e) || !below(e)) return;
        hide([e]);
        arm([e], (end) => {
          const er = e.getBoundingClientRect();
          const rg = document.createRange();
          rg.selectNodeContents(e);
          const tr = rg.getBoundingClientRect();
          const x0 = Math.round(tr.left - er.left);
          const x1 = Math.round(tr.right - er.left);
          const edge = Math.max(24, Math.round((x1 - x0) * 0.25));
          gsap.set(e, { opacity: 1, "--gs-m": `${x0 - edge}px`, "--gs-e": `${edge}px` });
          e.classList.add("gs-mask");
          return gsap.to(e, {
            "--gs-m": `${x1}px`,
            duration: 0.6,
            ease: "power2.out",
            delay: 0.15,
            onComplete: () => {
              e.classList.remove("gs-mask");
              gsap.set(e, { clearProps: "--gs-m,--gs-e" });
              end();
            },
          });
        });
      });

      // 1 headlines
      page.querySelectorAll("h2,h1").forEach((e) => {
        if (!ok(e) || !below(e)) return;
        hide([e]);
        arm([e], (end) => {
          gsap.set(e, { opacity: 1 });
          const sp = SplitText.create(e, { type: "lines", mask: "lines", linesClass: "gs-line", aria: "auto" });
          return gsap.from(sp.lines, {
            yPercent: 100,
            opacity: 0,
            duration: 0.54,
            stagger: 0.05,
            ease: "power3.out",
            delay: 0.2,
            onComplete: () => {
              sp.revert();
              end();
            },
          });
        });
      });

      // 4 plain fades
      const fades: Element[] = [];
      page.querySelectorAll(".rv").forEach((e) => {
        if (ok(e) && !e.querySelector("h2,.eyebrow") && below(e)) fades.push(e);
      });
      fades.forEach((e) => e.setAttribute("data-gs", ""));
      page.querySelectorAll("p,figure,picture,img,.lede").forEach((e) => {
        if (ok(e) && !e.matches(".eyebrow") && below(e)) {
          fades.push(e);
          e.setAttribute("data-gs", "");
        }
      });
      const byParent = new Map<Element, Element[]>();
      fades.forEach((e) => {
        const k = e.parentElement!;
        if (!byParent.has(k)) byParent.set(k, []);
        byParent.get(k)!.push(e);
      });
      byParent.forEach((els) => {
        els.forEach((e) => e.removeAttribute("data-gs"));
        hide(els);
        arm(els, (end) => gsap.to(els, { opacity: 1, duration: 0.45, delay: 0.2, stagger: 0.15, onComplete: end }));
      });

      const finishAll = () => armed.splice(0).forEach((a) => a.play(true));
      const onFocus = (ev: FocusEvent) => {
        const t = ev.target as Element;
        armed.forEach((a) => {
          if (a.els.some((x) => x === t || x.contains(t))) a.play(true);
        });
      };
      const onMq = (ev: MediaQueryListEvent) => ev.matches && finishAll();
      document.addEventListener("focusin", onFocus, true);
      addEventListener("beforeprint", finishAll);
      mq.addEventListener("change", onMq);
      cleanup = () => {
        finishAll();
        triggers.forEach((t) => t.kill());
        document.removeEventListener("focusin", onFocus, true);
        removeEventListener("beforeprint", finishAll);
        mq.removeEventListener("change", onMq);
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [path]);

  return null;
}
