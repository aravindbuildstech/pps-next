import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CheckIcon, Eyebrow, btnClass } from "@/components/ui";
import { QuoteButton } from "@/components/quote";

/** Section head: eyebrow, H2 and optional lede. Centered only over an equal-width grid or a short CTA band. */
export function SecHead({
  eyebrow,
  title,
  id,
  dark,
  center,
  children,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  id?: string;
  dark?: boolean;
  center?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-[46rem]", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow dark={dark} center={center}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 id={id} className="m-0 text-[clamp(36.8px,5.29vw,55.2px)]">
        {title}
      </h2>
      {children}
    </div>
  );
}

/** Red check ticks list. */
export function Ticks({ items, className, dark }: { items: ReactNode[]; className?: string; dark?: boolean }) {
  return (
    <ul className={cn("m-0 grid list-none gap-2 p-0", className)}>
      {items.map((it, i) => (
        <li key={i} className={cn("relative pl-[26px] text-base leading-[1.45]", dark && "text-soft")}>
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-0.5 h-[7px] w-3 -rotate-45 border-b-2 border-l-2 border-red"
          />
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Checkmark list with rules between rows (dark comparison cards). */
export function CheckRows({ items, dash, className }: { items: ReactNode[]; dash?: boolean; className?: string }) {
  return (
    <ul className={cn("m-0 list-none p-0", className)}>
      {items.map((it, i) => (
        <li key={i} className="relative border-t border-line-slate py-2.5 pl-7 leading-[1.45]">
          {dash ? (
            <span aria-hidden="true" className="absolute top-[1.35rem] left-1 h-px w-3 bg-current" />
          ) : (
            <CheckIcon className="absolute top-3.5 left-0.5" />
          )}
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Closing CTA band: red with the cable texture, white primary button. */
export function CloseBand({
  id,
  eyebrow,
  title,
  sub,
  center = true,
  interest,
  buttonLabel = "Request a quote",
  children,
}: {
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
  interest?: string;
  buttonLabel?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="on-dark relative isolate bg-red py-14 text-white sm:py-20 forced-colors:bg-[Canvas]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-red bg-[url(/img/cta-texture.webp)] bg-cover bg-no-repeat bg-blend-multiply [background-position:18%_center] min-[720px]:[background-position:center_42%] forced-colors:hidden"
      />
      <div
        className={cn(
          "wrap grid items-center gap-6",
          center ? "justify-items-center text-center" : "min-[900px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] min-[900px]:gap-12",
        )}
      >
        <div>
          {eyebrow && (
            <Eyebrow center={center} className="text-white [&_.mark-bars]:bg-white">
              {eyebrow}
            </Eyebrow>
          )}
          <h2 id={`${id}-title`} className="mb-2.5 text-[clamp(36.8px,5.29vw,55.2px)]">
            {title}
          </h2>
          {sub && <p className={cn("m-0 max-w-[60ch] text-balance text-white", center && "mx-auto")}>{sub}</p>}
        </div>
        <div className={cn(!center && "min-[900px]:justify-self-end min-[900px]:text-right", "max-sm:w-full")}>
          {children ?? (
            <QuoteButton interest={interest} className={btnClass("light", "md", "min-w-[220px] max-sm:w-full")}>
              {buttonLabel}
            </QuoteButton>
          )}
        </div>
      </div>
    </section>
  );
}

/** Numbered key list (cutaway callouts): ink circles with white numbers. */
export function NumKey({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ol className={cn("m-0 grid list-none gap-2 p-0", className)}>
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[24px_1fr] items-center gap-x-3 text-base leading-[1.4]">
          <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-ink font-cond text-[13px] leading-none font-semibold text-white">
            {i + 1}
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ol>
  );
}
