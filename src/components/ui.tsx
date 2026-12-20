import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { LHB_LIVE } from "@/lib/flags";
import { cn } from "@/lib/cn";

/** "Liquid Heat Bank™" with the small superscript mark. Always ™, never ®. */
export function Reg({ children = "Liquid Heat Bank" }: { children?: ReactNode }) {
  return (
    <span className="whitespace-nowrap">
      {children}
      <sup className="reg">™</sup>
    </span>
  );
}

/** Renders only while the Liquid Heat Bank™ is live (LHB_LIVE). */
export function Lhb({ children }: { children: ReactNode }) {
  return LHB_LIVE ? <>{children}</> : null;
}
/** Alternate content shown only before launch. */
export function LhbOff({ children }: { children: ReactNode }) {
  return LHB_LIVE ? null : <>{children}</>;
}

/** Eyebrow with the three-bar mark. Centered eyebrows have no mark. */
export function Eyebrow({
  children,
  dark,
  muted,
  center,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  dark?: boolean;
  muted?: boolean;
  center?: boolean;
  className?: string;
  as?: "p" | "h2" | "div";
}) {
  return (
    <Tag
      className={cn(
        "eyebrow mb-[18px] flex items-center gap-2 font-cond text-[15px] leading-[1.3] font-semibold tracking-[.02em] uppercase lg:text-[18px]",
        dark ? "text-gray" : muted ? "text-muted" : "text-ink",
        center && "justify-center",
        className,
      )}
    >
      {!center && <span className="mark-bars" aria-hidden="true" />}
      <span>{children}</span>
    </Tag>
  );
}

type Variant = "primary" | "ghost-light" | "ghost" | "light";

export function btnClass(variant: Variant = "primary", size: "md" | "lg" | "sm" = "md", className?: string) {
  return cn(
    "relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-btn border-2 font-cond leading-[1.2] font-semibold tracking-[.02em] no-underline transition-colors duration-200",
    size === "md" && "min-h-12 px-[22px] py-3 text-base",
    size === "lg" && "min-h-[54px] px-7 text-[17px]",
    size === "sm" && "min-h-11 px-3.5 py-[9px] text-[15px]",
    variant === "primary" && "border-transparent bg-red text-white hover:bg-red-dk",
    variant === "light" && "border-transparent bg-white text-ink hover:bg-paper",
    variant === "ghost-light" && "border-white bg-transparent text-white hover:bg-white/10 focus-visible:bg-white/10 active:bg-white/15",
    variant === "ghost" && "border-ink bg-transparent text-ink hover:bg-ink/6 focus-visible:bg-ink/6 active:bg-ink/10",
    className,
  );
}

export function BtnLink({
  variant,
  size,
  className,
  ...rest
}: ComponentProps<typeof Link> & { variant?: Variant; size?: "md" | "lg" | "sm" }) {
  return <Link className={btnClass(variant, size, className)} {...rest} />;
}

export function ExtIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("size-4 flex-none", className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("size-4 flex-none", className)} viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

/** Review-mode Verify tag (hidden in customer view). */
export function Verify({ children = "Verify" }: { children?: ReactNode }) {
  return <span className="verify">{children}</span>;
}

/** Underlined text link. */
export function TextLink({ className, ...rest }: ComponentProps<typeof Link>) {
  return <Link className={cn("link-line hover:text-red", className)} {...rest} />;
}
