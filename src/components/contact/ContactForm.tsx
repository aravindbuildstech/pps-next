"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/app/actions";
import { ErrorSummary, Field, checkRules, fieldClass, selectClass, type Rule } from "@/components/form";
import { CARRY_KEY } from "@/components/quote";
import { ExtIcon, btnClass } from "@/components/ui";
import { LHB_LIVE } from "@/lib/flags";
import { cn } from "@/lib/cn";

const CAREERS_URL = "https://example.com/overwatch-careers";

const INTERESTS: [string, string][] = [
  ...(LHB_LIVE ? ([["lhb", "Liquid Heat Bank™"]] as [string, string][]) : []),
  ["load_bank_rentals", "Load bank rentals"],
  ["asset_management", "Asset management"],
  ["commissioning_bundle", "Commissioning bundle"],
  ["careers", "Careers"],
  ["other", "Something else"],
];
const UNITS: [string, string][] = [
  ...(LHB_LIVE ? ([["lhb", "Liquid Heat Bank™"]] as [string, string][]) : []),
  ["lc20", "500 kW Liquid-Cooled Load Bank"],
  ["m2805", "500 kW Air-Cooled Load Bank"],
];

const RULES: Rule[] = [
  { id: "f-interest", name: "interest", message: "Choose what you're interested in." },
  { id: "f-first", name: "firstname", message: "Enter your first name." },
  { id: "f-last", name: "lastname", message: "Enter your last name." },
  { id: "f-email", name: "email", message: "Enter an email like name@company.com.", email: true },
  { id: "f-co", name: "company", message: "Enter your company." },
];

/** Fields shown only for some interests. Hidden ones are disabled, so they are not sent. */
function For({ on, interest, full, children }: { on: string[]; interest: string; full?: boolean; children: (disabled: boolean) => ReactNode }) {
  const off = !interest || !on.includes(interest);
  return (
    <div className={cn(full && "sm:col-span-2")} hidden={off}>
      {children(off)}
    </div>
  );
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const sum = useRef<HTMLDivElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const [interest, setInterest] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prefill, setPrefill] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  /* Prefill from the URL (?interest=&unit=&mw=&date=&from=helper) and from the quick quote dialog's carry. */
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    const p = new URLSearchParams(location.search);
    const el = <T extends HTMLElement = HTMLInputElement>(n: string) => f.elements.namedItem(n) as T | null;
    const has = (list: [string, string][], v: string | null) => !!v && list.some(([k]) => k === v);
    const it = p.get("interest");
    const unit = p.get("unit");
    // The URL is only readable in the browser, after hydration, so this sync belongs in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (has(INTERESTS, it)) setInterest(it!);

    requestAnimationFrame(() => {
      if (has(UNITS, unit)) el<HTMLSelectElement>("unit")!.value = unit!;
      const mw = p.get("mw");
      if (mw && /^\d+(\.\d+)?$/.test(mw)) el("mw_needed")!.value = mw;
      const date = p.get("date");
      if (date && /^\d{4}-\d{2}$/.test(date)) el("target_date")!.value = date;
      try {
        const carry = JSON.parse(sessionStorage.getItem(CARRY_KEY) || "null") as Record<string, string> | null;
        if (carry) {
          for (const [k, v] of Object.entries(carry)) {
            const i = el(k);
            if (i && !i.value) i.value = v;
          }
          sessionStorage.removeItem(CARRY_KEY);
        }
      } catch {}
    });
    const what = has(UNITS, unit) ? UNITS.find(([k]) => k === unit)![1] : has(INTERESTS, it) ? INTERESTS.find(([k]) => k === it)![1] : "";
    setPrefill(
      p.get("from") === "helper"
        ? "We copied your answers into the form. Add your contact details to send."
        : what
          ? `Request started for: ${what}. Add your details to send.`
          : "",
    );
  }, []);

  const careers = interest === "careers";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (careers) return;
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
    setSent(true);
    requestAnimationFrame(() => thanks.current?.focus());
  }

  function again() {
    form.current?.reset();
    setInterest("");
    setErrors({});
    setPrefill("");
    setSent(false);
    requestAnimationFrame(() => document.getElementById("f-interest")?.focus());
  }

  const aria = (n: string, id: string) => ({
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": errors[n] ? `${id}-err` : undefined,
  });
  const lbl = "[&_label]:text-[15px] [&_label]:leading-6";

  return (
    <>
      <form ref={form} id="leadForm" noValidate onSubmit={onSubmit} hidden={sent} className={lbl}>
        <ErrorSummary ref={sum} errors={errors} rules={RULES} />
        {prefill && <div className="mb-4 flex flex-wrap items-center gap-2.5 rounded-card border-l-4 border-red bg-paper px-3.5 py-2.5 text-[15px]">{prefill}</div>}
        <Field id="f-interest" label="What are you interested in?" error={errors.interest}>
          <select
            id="f-interest"
            name="interest"
            required
            value={interest}
            onChange={(e) => {
              setInterest(e.target.value);
              setErrors({});
              if (e.target.value === "careers") requestAnimationFrame(() => note.current?.focus());
            }}
            className={selectClass}
            {...aria("interest", "f-interest")}
          >
            <option value="">Choose one</option>
            {INTERESTS.map(([v, t]) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <div ref={note} hidden={!careers} tabIndex={-1} role="status" className="mt-4 rounded-card border-l-4 border-ink bg-paper p-[18px]">
          <h3 className="mb-2 text-[1.61rem]">Hiring happens at Overwatch</h3>
          <p className="mb-4">We don&apos;t take job applications through this form. Overwatch handles hiring and HR for Patriot Power Services.</p>
          <a className={btnClass("primary")} href={CAREERS_URL} data-placeholder-link target="_blank" rel="noopener">
            Go to Overwatch careers
            <ExtIcon />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <span className="ph-tag ml-2">URL TBD</span>
        </div>

        <div hidden={careers}>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            <Field id="f-first" label="First name" error={errors.firstname}>
              <input id="f-first" name="firstname" autoComplete="given-name" required className={fieldClass} {...aria("firstname", "f-first")} />
            </Field>
            <Field id="f-last" label="Last name" error={errors.lastname}>
              <input id="f-last" name="lastname" autoComplete="family-name" required className={fieldClass} {...aria("lastname", "f-last")} />
            </Field>
            <Field id="f-email" label="Work email" error={errors.email}>
              <input id="f-email" name="email" type="email" autoComplete="email" required className={fieldClass} {...aria("email", "f-email")} />
            </Field>
            <Field id="f-phone" label="Phone" optional>
              <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
            </Field>
            <Field id="f-co" label="Company" full error={errors.company}>
              <input id="f-co" name="company" autoComplete="organization" required className={fieldClass} {...aria("company", "f-co")} />
            </Field>

            <For on={["lhb", "load_bank_rentals"]} interest={interest}>
              {(d) => (
                <Field id="f-unit" label="Unit" optional>
                  <select id="f-unit" name="unit" disabled={d} className={selectClass}>
                    <option value="">Not sure yet</option>
                    {UNITS.map(([v, t]) => (
                      <option key={v} value={v}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              )}
            </For>
            <For on={["lhb", "load_bank_rentals"]} interest={interest}>
              {(d) => (
                <Field id="f-mw" label="Load needed, in MW" optional>
                  <input id="f-mw" name="mw_needed" inputMode="decimal" placeholder="For example, 7" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["load_bank_rentals"]} interest={interest}>
              {(d) => (
                <Field id="f-cool" label="Cooling type" optional>
                  <select id="f-cool" name="cooling_type" disabled={d} className={selectClass}>
                    <option value="">Not sure yet</option>
                    {LHB_LIVE && <option value="heat">Heat bank (Liquid Heat Bank™)</option>}
                    <option value="liquid">Liquid-cooled load banks</option>
                    <option value="air">Air-cooled load banks</option>
                  </select>
                </Field>
              )}
            </For>
            <For on={["lhb", "load_bank_rentals"]} interest={interest}>
              {(d) => (
                <Field id="f-dur" label="Rental length" optional>
                  <select id="f-dur" name="rental_term" disabled={d} className={selectClass}>
                    <option value="">Not sure yet</option>
                    <option value="short">Short-term</option>
                    <option value="medium">Medium-term</option>
                    <option value="long">Long-term</option>
                  </select>
                </Field>
              )}
            </For>
            <For on={["lhb", "load_bank_rentals", "commissioning_bundle"]} interest={interest}>
              {(d) => (
                <Field id="f-loc" label="Project location" optional>
                  <input id="f-loc" name="project_location" placeholder="City, state" autoComplete="address-level2" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["lhb", "load_bank_rentals", "commissioning_bundle"]} interest={interest}>
              {(d) => (
                <Field id="f-date" label="Target start month" optional>
                  <input id="f-date" name="target_date" type="month" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["asset_management"]} interest={interest}>
              {(d) => (
                <Field id="f-units" label="About how many units do you own?" optional>
                  <input id="f-units" name="units_owned" inputMode="numeric" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["asset_management"]} interest={interest}>
              {(d) => (
                <Field id="f-types" label="Makes or models" optional>
                  <input id="f-types" name="unit_models" placeholder="For example, 500 kW liquid-cooled" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["asset_management"]} interest={interest} full>
              {(d) => (
                <Field id="f-loc2" label="Where are they now?" optional>
                  <input id="f-loc2" name="project_location" placeholder="City, state, or site name" disabled={d} className={fieldClass} />
                </Field>
              )}
            </For>
            <For on={["asset_management"]} interest={interest} full>
              {(d) => (
                <fieldset disabled={d} className="m-0 border-0 p-0">
                  <legend className="mb-2 font-cond text-sm leading-[1.3] font-bold">
                    What do you need? <span className="font-sans text-[13px] font-normal text-muted">(optional)</span>
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      ["maintenance", "Maintenance and repairs"],
                      ["storage", "Secure storage"],
                      ["logistics", "Shipping to and from sites"],
                      ["extra", "Extra equipment or technicians"],
                    ].map(([v, t]) => (
                      <label
                        key={v}
                        className="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-field border-[1.5px] border-[#767676] px-3 py-2.5 font-sans !text-[15px] !leading-[1.35] font-normal"
                      >
                        <input type="checkbox" name="services" value={v} className="mt-px size-5 flex-none accent-red" />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </For>
            <Field id="f-msg" label="How can we help?" optional full>
              <textarea id="f-msg" name="message" className={cn(fieldClass, "min-h-24 resize-y")} />
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="submit" id="submitBtn" disabled={careers || pending} className={btnClass("primary", "md", "disabled:opacity-60")}>
              Send my request
            </button>
          </div>
        </div>
      </form>

      <div ref={thanks} hidden={!sent} tabIndex={-1} className="focus:outline-none">
        <h3 className="mb-2 text-[1.84rem]">Thanks. We have your request</h3>
        <p className="mb-3">Someone from our team will follow up by email.</p>
        <p className="review-only mb-4">
          <span className="ph-tag">Prototype: nothing was sent. Response time to confirm with PPS.</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" onClick={again} className={btnClass("primary")}>
            Send another request
          </button>
          <Link href="/" className="link-line hover:text-red">
            Back to the home page
          </Link>
        </div>
      </div>
    </>
  );
}
