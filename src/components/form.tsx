"use client";

import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export const fieldClass =
  "w-full min-h-12 rounded-field border-[1.5px] border-[#767676] bg-white px-3.5 py-2.5 font-sans text-base text-ink aria-[invalid=true]:border-red aria-[invalid=true]:shadow-[inset_0_0_0_1px_var(--color-red)]";
export const selectClass = cn(
  fieldClass,
  "appearance-none pr-10 bg-no-repeat [background-image:linear-gradient(45deg,transparent_50%,var(--color-ink)_50%),linear-gradient(135deg,var(--color-ink)_50%,transparent_50%)] [background-position:calc(100%-20px)_50%,calc(100%-14px)_50%] [background-size:6px_6px]",
);

export function Field({
  id,
  label,
  optional,
  error,
  full,
  hidden,
  hint,
  children,
}: {
  id: string;
  label: ReactNode;
  optional?: boolean;
  error?: string;
  full?: boolean;
  hidden?: boolean;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={cn(full && "sm:col-span-2")} hidden={hidden}>
      <label htmlFor={id} className="mb-[5px] block font-cond text-sm leading-[1.6] font-semibold tracking-[.02em]">
        {label}{" "}
        <span className="text-[13px] font-normal text-muted">{optional ? "(optional)" : "(required)"}</span>
      </label>
      {hint}
      {children}
      {error && (
        <p className="mt-1.5 text-sm font-bold text-red" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export type Rule = { id: string; name: string; message: string; email?: boolean };

export function checkRules(form: HTMLFormElement, rules: Rule[]) {
  const errors: Record<string, string> = {};
  for (const r of rules) {
    const el = form.elements.namedItem(r.name) as HTMLInputElement | null;
    const val = (el?.value ?? "").trim();
    const ok = val !== "" && (!r.email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val));
    if (!ok) errors[r.name] = r.message;
  }
  return errors;
}

/** "Please fix N fields" summary. Focus moves here on a failed submit; each link focuses its field. */
export const ErrorSummary = forwardRef<HTMLDivElement, { errors: Record<string, string>; rules: Rule[] }>(function ErrorSummary(
  { errors, rules },
  ref,
) {
  const bad = rules.filter((r) => errors[r.name]);
  return (
    <div ref={ref} tabIndex={-1} hidden={!bad.length} className="mb-4 rounded-card border-2 border-red px-4 py-3.5">
      <h3 className="mb-1.5 font-cond text-base font-bold">Please fix {bad.length === 1 ? "1 field" : `${bad.length} fields`}</h3>
      <ul className="m-0 list-disc pl-5">
        {bad.map((r) => (
          <li key={r.name}>
            <a
              href={`#${r.id}`}
              className="underline"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(r.id)?.focus();
              }}
            >
              {errors[r.name]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});
