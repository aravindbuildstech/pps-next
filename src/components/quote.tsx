"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { submitLead } from "@/app/actions";
import { LHB_LIVE } from "@/lib/flags";
import { QUOTE_INTERESTS } from "@/lib/site";
import { cn } from "@/lib/cn";
import { btnClass } from "@/components/ui";
import { ErrorSummary, Field, checkRules, fieldClass, selectClass, type Rule } from "@/components/form";

type Ctx = { open: (interest?: string) => void };
const QuoteCtx = createContext<Ctx>({ open: () => {} });
export const useQuote = () => useContext(QuoteCtx);

const RULES: Rule[] = [
  { id: "q-first", name: "firstname", message: "Enter your first name." },
  { id: "q-last", name: "lastname", message: "Enter your last name." },
  { id: "q-email", name: "email", message: "Enter an email like name@company.com.", email: true },
  { id: "q-co", name: "company", message: "Enter your company." },
  { id: "q-interest", name: "interest", message: "Choose what you need a quote for." },
];

/** Key the Contact page reads to carry over what someone typed in the quick quote. */
export const CARRY_KEY = "pps-quote-carry";

export function QuoteProvider({ children }: { children: ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const sum = useRef<HTMLDivElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const toContact = useRef(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  const open = useCallback((interest?: string) => {
    const d = dlg.current;
    if (!d) return;
    opener.current = document.activeElement as HTMLElement;
    toContact.current = false;
    setSent(false);
    setErrors({});
    const sel = form.current?.elements.namedItem("interest") as HTMLSelectElement | null;
    if (sel && interest && [...sel.options].some((o) => o.value === interest)) sel.value = interest;
    if (!d.open) d.showModal();
    document.body.classList.add("overflow-hidden");
    requestAnimationFrame(() => document.getElementById("q-first")?.focus());
  }, []);

  const close = useCallback(() => dlg.current?.close(), []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => {
      document.body.classList.remove("overflow-hidden");
      if (!toContact.current) opener.current?.focus?.();
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === d) close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onClick);
    // Any [data-quote] element anywhere opens the dialog (works from server components too).
    const onDoc = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-quote]");
      if (!t) return;
      e.preventDefault();
      open(t.dataset.interest);
    };
    document.addEventListener("click", onDoc);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onClick);
      document.removeEventListener("click", onDoc);
    };
  }, [close, open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const errs = checkRules(f, RULES);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => sum.current?.focus());
      return;
    }
    setPending(true);
    const res = await submitLead(new FormData(f));
    setPending(false);
    if (!res.ok) {
      setErrors(res.errors);
      requestAnimationFrame(() => sum.current?.focus());
      return;
    }
    f.reset();
    setSent(true);
    requestAnimationFrame(() => thanks.current?.focus());
  }

  function toFullForm(e: React.MouseEvent) {
    e.preventDefault();
    const f = form.current;
    if (!f) return;
    const data: Record<string, string> = {};
    for (const k of ["firstname", "lastname", "email", "company", "message"]) {
      const v = (f.elements.namedItem(k) as HTMLInputElement | null)?.value;
      if (v) data[k] = v;
    }
    try {
      sessionStorage.setItem(CARRY_KEY, JSON.stringify(data));
    } catch {}
    const interest = (f.elements.namedItem("interest") as HTMLSelectElement).value;
    toContact.current = true;
    close();
    router.push("/contact" + (interest ? `?interest=${interest}` : ""));
  }

  const err = (n: string) => errors[n];
  const aria = (n: string, id: string) => ({ "aria-invalid": err(n) ? true : undefined, "aria-describedby": err(n) ? `${id}-err` : undefined });

  return (
    <QuoteCtx.Provider value={{ open }}>
      {children}
      <dialog
        ref={dlg}
        className="pps-dialog m-auto max-h-[calc(100%-24px)] w-[600px] max-w-[calc(100%-40px)] overflow-auto rounded-card bg-white p-0 text-ink shadow-[0_24px_60px_rgba(0,0,0,.4)]"
        aria-labelledby="q-title"
        aria-describedby="q-sub"
      >
        <div className="sticky top-0 z-[2] flex items-start justify-between gap-4 border-b border-line-lt bg-white px-6 pt-[22px] pb-3.5">
          <div>
            <h2 id="q-title" className="m-0 text-[clamp(1.84rem,3.45vw,2.415rem)]">
              Request a quote
            </h2>
            <p id="q-sub" className="mt-1 mb-0 text-[15px] text-muted">
              A few quick fields. We reply by email with next steps.
            </p>
          </div>
          <CloseButton onClick={close} />
        </div>
        <div className="px-6 pt-5 pb-[26px]">
          <form ref={form} noValidate onSubmit={onSubmit} hidden={sent}>
            <ErrorSummary ref={sum} errors={errors} rules={RULES} />
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <Field id="q-first" label="First name" error={err("firstname")}>
                <input id="q-first" name="firstname" autoComplete="given-name" required className={fieldClass} {...aria("firstname", "q-first")} />
              </Field>
              <Field id="q-last" label="Last name" error={err("lastname")}>
                <input id="q-last" name="lastname" autoComplete="family-name" required className={fieldClass} {...aria("lastname", "q-last")} />
              </Field>
              <Field id="q-email" label="Work email" error={err("email")}>
                <input id="q-email" name="email" type="email" autoComplete="email" required className={fieldClass} {...aria("email", "q-email")} />
              </Field>
              <Field id="q-co" label="Company" error={err("company")}>
                <input id="q-co" name="company" autoComplete="organization" required className={fieldClass} {...aria("company", "q-co")} />
              </Field>
              <Field id="q-interest" label="What do you need a quote for?" error={err("interest")} full>
                <select id="q-interest" name="interest" required defaultValue="" className={selectClass} {...aria("interest", "q-interest")}>
                  <option value="">Choose one</option>
                  {QUOTE_INTERESTS.filter((o) => LHB_LIVE || !("lhb" in o)).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="q-msg" label="Anything we should know?" optional full>
                <textarea id="q-msg" name="message" rows={3} className={cn(fieldClass, "min-h-24 resize-y")} />
              </Field>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button className={btnClass("primary")} type="submit" disabled={pending}>
                {pending ? "Sending…" : "Send my request"}
              </button>
            </div>
            <p className="mt-[18px] mb-0 text-[15px] text-muted">
              Need to share more details?{" "}
              <a href="/contact" onClick={toFullForm} className="font-bold text-ink underline">
                Use the full contact form
              </a>
            </p>
          </form>
          <div ref={thanks} hidden={!sent} tabIndex={-1} className="py-2 outline-none">
            <h3 className="mb-2 text-[1.84rem]">Thanks. We have your request</h3>
            <p>Someone from our team will follow up by email.</p>
            <p className="review-only">Prototype: nothing was sent. Response time to confirm with PPS.</p>
            <button className={btnClass("primary")} type="button" onClick={close}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </QuoteCtx.Provider>
  );
}

export function CloseButton({ onClick, className, label = "Close" }: { onClick: () => void; className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group grid size-11 flex-none cursor-pointer place-items-center rounded-btn border border-[#767676] bg-white text-ink transition-colors hover:border-red hover:bg-red hover:text-white",
        className,
      )}
    >
      <svg className="size-4 transition-transform duration-200 group-hover:rotate-90 motion-reduce:transition-none" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
      </svg>
    </button>
  );
}

/** Button that opens the quick quote dialog. Usable from server components. */
export function QuoteButton({
  children = "Request a quote",
  interest,
  className,
  ...rest
}: {
  children?: ReactNode;
  interest?: string;
  className?: string;
} & Record<`data-${string}`, string | boolean | undefined>) {
  return (
    <button type="button" data-quote data-interest={interest} aria-haspopup="dialog" className={className} {...rest}>
      <span>{children}</span>
      <span className="sr-only">, opens a short form</span>
    </button>
  );
}
