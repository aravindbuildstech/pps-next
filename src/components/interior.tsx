import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui";

export type Crumb = { label: ReactNode; href?: string };

export function Crumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-7 text-sm leading-[1.6]", className)}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1 text-gray max-[960px]:gap-0">
              {i > 0 && (
                <span aria-hidden="true" className="px-1 max-[960px]:px-[3px]">
                  /
                </span>
              )}
              {c.href && !last ? (
                <Link href={c.href} className="flex min-h-6 items-center text-soft underline underline-offset-2 hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={cn(last && "font-bold text-white")}>
                  {c.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Interior page hero (dark). `media` sits behind (image or video plus scrim); `aside` is the right column. */
export function PageHero({
  id,
  crumbs,
  eyebrow,
  title,
  lede,
  actions,
  aside,
  media,
  className,
  gridClassName,
}: {
  id: string;
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  media?: ReactNode;
  className?: string;
  gridClassName?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      data-hero
      className={cn("on-dark relative isolate overflow-hidden bg-near-black py-12 text-white lg:min-h-[520px]", className)}
    >
      {media ?? (
        /* default interior hero background: the pipes photo under the dark overlay (original .ihero::before) */
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(17,17,17,.6),rgba(17,17,17,0)_60%),linear-gradient(90deg,rgba(17,17,17,.95)_0%,rgba(17,17,17,.86)_50%,rgba(17,17,17,.74)_100%),url(/img/pipes.webp)] bg-cover bg-center bg-no-repeat forced-colors:hidden"
        />
      )}
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        <div className={cn("grid items-center gap-10 lg:gap-14", !!aside && "lg:grid-cols-[1.22fr_1fr]", gridClassName)}>
          <div>
            {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
            <h1 id={id} tabIndex={-1} className="mb-[18px] text-[clamp(2.76rem,5.75vw,4.6rem)] leading-[0.95] uppercase focus:outline-none">
              {title}
            </h1>
            {lede && <p className="mb-[26px] max-w-[46rem] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-[1.55] text-soft">{lede}</p>}
            {actions && <div className="flex flex-wrap items-center gap-x-[26px] gap-y-3.5">{actions}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Photo behind an interior hero, with the left-weighted scrim. */
export function HeroPhoto({ src, srcSet, sizes, position = "62% 50%" }: { src: string; srcSet?: string; sizes?: string; position?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={1920}
        height={1080}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover"
        style={{ objectPosition: position }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(180deg,rgb(17_17_17/.55)_0,rgb(17_17_17/0)_24%),linear-gradient(0deg,rgb(17_17_17/.6)_0,rgb(17_17_17/0)_28%),linear-gradient(90deg,rgb(17_17_17/.86)_0,rgb(17_17_17/.86)_40%,rgb(17_17_17/.5)_74%,rgb(17_17_17/.5)_100%)]" />
    </>
  );
}

/** Interior section. tone "a" white, "b" paper with dots, "dark" slate with dots. */
export function Sec({
  id,
  labelledBy,
  tone = "a",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: "a" | "b" | "dark";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-14 sm:py-20",
        tone === "a" && "bg-white",
        tone === "b" && "tex-dots-light bg-paper",
        tone === "dark" && "on-dark tex-dots-dark bg-slate text-white",
        className,
      )}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Interior section head (sec-head): eyebrow, H2 and muted lede. */
export function ISecHead({
  eyebrow,
  title,
  id,
  center,
  dark,
  children,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  id?: string;
  center?: boolean;
  dark?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 max-w-[760px]", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow center={center} dark={dark} muted={!dark}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 id={id} className="mb-[.5em]">
        {title}
      </h2>
      {children && (
        <div className={cn("[&>p]:m-0", dark ? "text-soft" : "text-muted", center && "mx-auto max-w-[586px] text-balance")}>{children}</div>
      )}
    </div>
  );
}

/** Tick list with rules between rows (.ipage .ticks). */
export function TickRows({ items, dark, className, size = "base" }: { items: ReactNode[]; dark?: boolean; className?: string; size?: "base" | "sm" }) {
  return (
    <ul className={cn("m-0 list-none p-0", className)}>
      {items.map((it, i) => (
        <li
          key={i}
          className={cn(
            "relative border-t py-2.5 pl-[30px]",
            dark ? "border-line-dk" : "border-line-lt",
            size === "sm" && "text-[15px] leading-6",
          )}
        >
          <span aria-hidden="true" className={cn("absolute left-0.5 h-2 w-3.5 -rotate-45 border-b-3 border-l-3 border-red", size === "sm" ? "top-[16px]" : "top-[17px]")} />
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Light card. `lift` adds the hover lift for cards that hold a link or button. */
export const cardClass = (lift = false) =>
  cn(
    "rounded-card border border-card-line bg-white",
    lift && "transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[3px] hover:border-ink hover:shadow-[0_14px_34px_rgba(26,26,26,.12)] focus-within:-translate-y-[3px] focus-within:border-ink motion-reduce:hover:translate-y-0",
  );

export function RelatedNav({ items, tone = "b" }: { items: { href: string; title: ReactNode; sub: ReactNode }[]; tone?: "a" | "b" }) {
  return (
    <nav aria-labelledby="rel-title" className={cn("border-t border-line-lt py-14", tone === "b" ? "tex-dots-light bg-paper" : "bg-white")}>
      <div className="wrap">
        <h2 id="rel-title" className="mb-5 text-h3">
          Keep exploring
        </h2>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {items.map((it) => (
            <li key={it.href} className="rv">
              <Link
                href={it.href}
                className="group grid h-full grid-cols-[minmax(0,1fr)_20px] items-center gap-x-4 rounded-card border border-card-line bg-white px-[26px] py-6 text-ink no-underline transition-colors hover:border-ink"
              >
                <span>
                  <b className="block text-xl leading-[1.25]">{it.title}</b>
                  <span className="mt-1.5 block leading-normal text-muted">{it.sub}</span>
                </span>
                <svg className="size-5 transition-transform duration-200 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] motion-reduce:transition-none" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** "Have these ready" style panel inside a dark hero. */
export function HeroAside({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <aside aria-labelledby={id} className="rounded-card border border-line-dk bg-near-black/80 p-6">
      <h2 id={id} className="mb-1.5 font-cond text-sm leading-[0.98] font-semibold tracking-[.005em] text-gray">
        {title}
      </h2>
      {children}
    </aside>
  );
}

/** Lucide-style line icons used on step cards. */
export function LineIcon({ name, className }: { name: "clipboard" | "truck" | "gauge" | "box" | "warehouse" | "wrench" | "calendar" | "shield" | "user" | "ruler" | "calendarCheck" | "calendarClock" | "clipboardCheck" | "plug" | "circleCheck"; className?: string }) {
  const paths: Record<string, ReactNode> = {
    clipboard: (
      <>
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
      </>
    ),
    truck: (
      <>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </>
    ),
    gauge: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
    box: (
      <>
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" />
        <path d="m3.3 7 8.7 5 8.7-5" />
      </>
    ),
    warehouse: (
      <>
        <path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z" />
        <path d="M6 18h12M6 14h12" />
        <rect x="6" y="10" width="12" height="12" />
      </>
    ),
    wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    ruler: (
      <>
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2" />
      </>
    ),
    calendarCheck: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </>
    ),
    calendarClock: (
      <>
        <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
        <path d="M16 2v4M8 2v4M3 10h5" />
        <circle cx="16" cy="16" r="6" />
        <path d="M16 14v2l1 1" />
      </>
    ),
    clipboardCheck: (
      <>
        <rect width="8" height="4" x="8" y="2" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
      </>
    ),
    plug: (
      <>
        <path d="M12 22v-5" />
        <path d="M9 8V2" />
        <path d="M15 8V2" />
        <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      </>
    ),
    circleCheck: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </>
    ),
    shield: <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
  };
  return (
    <svg className={cn("size-8 text-red", className)} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
