"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LHB_LIVE } from "@/lib/flags";
import { SERVICES } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Reg, btnClass } from "@/components/ui";
import { QuoteButton } from "@/components/quote";

/** Whole-label roll on hover (nav-roll from shared-base). Desktop only; reduced motion keeps it still. */
function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex items-center">
      <span className="relative inline-block h-[1.3em] overflow-hidden align-middle leading-[1.3] whitespace-pre max-lg:h-auto max-lg:overflow-visible">
        <span className="inline-block whitespace-pre transition-transform duration-600 ease-[cubic-bezier(0.625,0.05,0,1)] [text-shadow:0_1.3em_currentColor] group-focus-visible:-translate-y-[1.3em] motion-reduce:transition-none motion-reduce:!translate-y-0 max-lg:![text-shadow:none] max-lg:!translate-y-0 [@media(hover:hover)]:group-hover:-translate-y-[1.3em]">
          {children}
        </span>
      </span>
    </span>
  );
}

const linkBase =
  "group relative flex min-h-11 items-center gap-1.5 rounded-card px-3 text-[15px] font-semibold whitespace-nowrap text-nav no-underline transition-colors duration-150 hover:text-white " +
  // desktop underline bar
  "lg:after:absolute lg:after:right-3 lg:after:bottom-2.5 lg:after:left-3 lg:after:h-0.5 lg:after:origin-left lg:after:scale-x-[.35] lg:after:bg-white lg:after:opacity-0 lg:after:transition-[opacity,transform] lg:after:duration-200 lg:after:content-[''] lg:hover:after:scale-x-100 lg:hover:after:opacity-55 " +
  "lg:focus-visible:rounded-md lg:focus-visible:text-white lg:focus-visible:outline-2 lg:focus-visible:outline-offset-2 lg:focus-visible:outline-white " +
  // mobile rows
  "max-lg:min-h-[52px] max-lg:rounded-none max-lg:border-b max-lg:border-line-dk max-lg:focus-visible:outline-2 max-lg:focus-visible:-outline-offset-2 max-lg:focus-visible:outline-white";
const linkCurrent =
  "text-white lg:after:scale-x-100 lg:after:!bg-red-line lg:after:opacity-100 max-lg:pl-4 max-lg:shadow-[inset_3px_0_0_var(--color-red-line)]";

export function SiteHeader() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(false);
  const [compact, setCompact] = useState(false);
  const subLi = useRef<HTMLLIElement>(null);
  const subBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  /* child pages light up their parent link (original data-nav-parent) */
  const NAV_PARENT: Record<string, string> = { "/lhb-one-pager": "/liquid-heat-bank", "/case-study": "/liquid-heat-bank" };
  const navPath = NAV_PARENT[path] ?? path;
  const isCurrent = (href: string) => (href === "/" ? path === "/" : navPath === href || navPath.startsWith(href + "/"));
  const inServices = SERVICES.some((s) => isCurrent(s.href));

  // Close menus on route change (state reset during render, as React recommends over an effect).
  const [menuPath, setMenuPath] = useState(path);
  if (menuPath !== path) {
    setMenuPath(path);
    setMenu(false);
    setSub(false);
  }


  // Desktop header shrinks from 80px to 69px past 32px of scroll (back to tall under 16px).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setCompact((c) => (c ? y > 16 : y > 32));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes the dropdown (desktop) or the menu (mobile); outside click closes the dropdown.
  useEffect(() => {
    const desk = () => window.matchMedia("(min-width:1024px)").matches;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (sub && desk()) {
        setSub(false);
        subBtn.current?.focus();
      } else if (menu) {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (desk() && subLi.current && !subLi.current.contains(e.target as Node)) setSub(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [sub, menu]);

  const top = [
    { href: "/", label: "Home" },
    ...(LHB_LIVE ? [{ href: "/liquid-heat-bank", label: <Reg /> }] : []),
  ];
  const rest = [
    { href: "/equipment", label: "Equipment library" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const navLink = (l: { href: string; label: ReactNode }) => (
    <li key={l.href} className="relative">
      <Link href={l.href} aria-current={isCurrent(l.href) ? (path === l.href ? "page" : "true") : undefined} className={cn(linkBase, isCurrent(l.href) && linkCurrent)}>
        <Roll>{l.label}</Roll>
      </Link>
    </li>
  );

  return (
    <>
      <header
        className={cn(
          "on-dark fixed inset-x-0 top-0 z-100 bg-near-black text-white transition-[height] duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none max-lg:border-b max-lg:border-white/8",
          "h-[68px] lg:h-20",
          compact && "lg:h-[69px]",
        )}
      >
        <div className="relative mx-auto flex h-full w-full max-w-[1200px] items-center gap-2 px-4 min-[400px]:px-5 min-[480px]:gap-5 md:px-8 lg:grid lg:max-w-none lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] lg:gap-2 lg:px-6 xl:gap-5 xl:px-[clamp(24px,3.4vw,48px)]">
          <Link href="/" className="flex min-h-11 flex-none items-center justify-self-start" aria-current={path === "/" ? "page" : undefined}>
            <Image
              src="/img/pps-logo.svg"
              alt="Patriot Power Services home"
              width={154}
              height={30}
              priority
              className={cn(
                "h-6 w-auto origin-left transition-transform duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)] min-[480px]:h-[30px] min-[1120px]:h-[34px] xl:h-10 motion-reduce:transition-none",
                compact && "min-[1120px]:scale-[.88] xl:scale-75",
              )}
            />
          </Link>

          <nav
            id="siteNav"
            aria-label="Main"
            className={cn(
              "lg:static lg:block lg:justify-self-center",
              "max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100vh-68px)] max-lg:overflow-auto max-lg:border-b max-lg:border-line-dk max-lg:bg-ink",
              !menu && "max-lg:hidden",
            )}
          >
            <ul className="m-0 flex list-none gap-0.5 p-0 max-lg:flex-col max-lg:px-5 max-lg:pt-2 max-lg:pb-5">
              {top.map(navLink)}
              <li ref={subLi} className="relative max-lg:border-b max-lg:border-line-dk" onBlur={(e) => {
                if (window.matchMedia("(min-width:1024px)").matches && e.relatedTarget && !subLi.current?.contains(e.relatedTarget as Node)) setSub(false);
              }}>
                <button
                  ref={subBtn}
                  type="button"
                  aria-expanded={sub}
                  aria-controls="subServices"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSub((s) => !s);
                  }}
                  className={cn(
                    linkBase,
                    "w-full cursor-pointer border-0 bg-transparent font-sans lg:pr-[30px] lg:after:right-[30px] max-lg:justify-between max-lg:border-b-0",
                    (inServices || sub) && "text-white",
                    inServices && "lg:after:scale-x-100 lg:after:!bg-red-line lg:after:opacity-100 max-lg:pl-4 max-lg:shadow-[inset_3px_0_0_var(--color-red-line)]",
                    sub && "lg:after:scale-x-100 lg:after:!bg-white lg:after:opacity-100",
                  )}
                >
                  <Roll>Services</Roll>
                  {inServices && <span className="sr-only">, current section</span>}
                  <svg
                    className={cn("size-3 transition-transform duration-200 lg:absolute lg:top-1/2 lg:right-3 lg:-mt-1.5", sub && "rotate-180")}
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>
                <ul
                  id="subServices"
                  className={cn(
                    "m-0 list-none",
                    !sub && "hidden",
                    "lg:absolute lg:top-[calc(100%+26px)] lg:left-0 lg:z-[120] lg:w-[340px] lg:rounded-card lg:border lg:border-white/8 lg:bg-ink lg:p-2.5 lg:shadow-[0_18px_40px_rgba(0,0,0,.4)]",
                    "lg:before:absolute lg:before:inset-x-0 lg:before:bottom-full lg:before:h-7 lg:before:content-['']",
                    compact && "lg:top-[calc(100%+20.5px)]",
                    "max-lg:pt-1.5 max-lg:pb-2.5 max-lg:pl-2.5",
                  )}
                >
                  {SERVICES.map((s) => (
                    <li key={s.href} className="lg:[&+&]:mt-0.5">
                      <Link
                        href={s.href}
                        aria-current={isCurrent(s.href) ? "page" : undefined}
                        className={cn(
                          "my-0.5 block min-h-11 rounded-lg px-3.5 py-2.5 leading-[1.3] font-bold text-white no-underline transition-colors duration-150 hover:bg-[#3a3a3a] focus-visible:bg-[#3a3a3a] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white lg:my-0 lg:px-4 lg:py-3 lg:text-base",
                          isCurrent(s.href) && "shadow-[inset_3px_0_0_var(--color-red-line)]",
                        )}
                      >
                        {s.label}
                        <small className="mt-[3px] block text-sm leading-[1.35] font-normal text-[#c9c6c1]">{s.blurb}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {rest.map(navLink)}
            </ul>
          </nav>

          <QuoteButton
            data-head-cta
            className={cn(
              btnClass("primary", "sm"),
              "ml-auto min-h-11 flex-none justify-self-end px-3 text-[15px] min-[400px]:px-3.5 lg:ml-0 lg:px-3.5 xl:px-[18px] xl:text-base",
              "on-dark focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
            )}
          >
            <span className="max-[359px]:sr-only">Request a quote</span>
            <span className="hidden max-[359px]:inline" aria-hidden="true">
              Quote
            </span>
          </QuoteButton>

          <button
            ref={menuBtn}
            type="button"
            aria-expanded={menu}
            aria-controls="siteNav"
            onClick={() => {
              setMenu((m) => !m);
              if (!menu) setSub(true);
            }}
            className="group inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-1.5 rounded-btn border border-white/45 bg-transparent px-2.5 font-cond text-[15px] font-semibold tracking-[.02em] text-white transition-colors hover:bg-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[400px]:px-3.5 lg:hidden"
          >
            {menu ? (
              <svg className="size-4 transition-transform group-hover:rotate-90" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 4h14M2 9h14M2 14h14" />
              </svg>
            )}
            <span>{menu ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>
      {menu && (
        <div
          className="fixed inset-0 z-90 bg-[rgba(12,15,22,.62)] lg:hidden"
          onClick={() => {
            setMenu(false);
            menuBtn.current?.focus();
          }}
        />
      )}
    </>
  );
}
