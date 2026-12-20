"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { fieldClass, selectClass } from "@/components/form";
import { btnClass } from "@/components/ui";
import { LHB_LIVE } from "@/lib/flags";

type Rec = { t: string; b: string; why: string; interest: string; unit: string; mw: string; month: string };

const labelClass = "mb-[5px] block font-cond text-sm leading-[1.6] font-semibold tracking-[.02em]";

export function Helper() {
  const router = useRouter();
  const [rec, setRec] = useState<Rec | null>(null);
  const recRef = useRef<HTMLDivElement>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const w = String(f.get("testing"));
    const mwRaw = String(f.get("mw") ?? "").replace(",", ".");
    const mw = parseFloat(mwRaw);
    const has = !isNaN(mw) && mw > 0;
    let t: string, b: string, why: string, interest = "load_bank_rentals", unit = "";
    if (w === "plant") {
      const n = has ? Math.ceil(mw / 7) : 0;
      interest = "lhb";
      unit = "lhb";
      t = "Start with the Liquid Heat Bank™";
      b = has
        ? `About ${n} trailer${n > 1 ? "s" : ""} for ${mw} MW, at 7 MW each.${n > 4 ? " Above 28 MW, our team plans the layout with you." : ""}`
        : "Each trailer adds 7 MW, and up to 4 run as one 28 MW system.";
      why = "It heats plant water from outside, so the hall does not need to be ready.";
    } else if (w === "hall") {
      unit = "lc20";
      t = "Start with 500 kW Liquid-Cooled Load Banks";
      b = "Our team works out the unit count from your loop design and load.";
      why = "Liquid-cooled units connect to the loop the way rack equipment will.";
    } else if (w === "elec") {
      unit = "m2805";
      t = "Start with the 500 kW Air-Cooled Load Bank";
      b = "Each unit is rated up to 500 kW. Our team works out the unit count from your load.";
      why = "Air-cooled units need no water loop. Voltage depends on your gear.";
    } else {
      t = "Let us size it with you";
      b = "Send the load and month, and our team will suggest a mix.";
      why = "Most requests start with a call and a test plan.";
      interest = "";
    }
    setRec({ t, b, why, interest, unit, mw: has ? String(mw) : "", month: String(f.get("month") ?? "") });
    requestAnimationFrame(() => recRef.current?.focus());
  }

  function send() {
    if (!rec) return;
    const q = new URLSearchParams({ interest: rec.interest || "load_bank_rentals", from: "helper" });
    if (rec.unit) q.set("unit", rec.unit);
    if (rec.mw) q.set("mw", rec.mw);
    if (rec.month) q.set("date", rec.month);
    router.push(`/contact?${q}`);
  }

  return (
    <div className="rv">
      <form id="helpForm" noValidate aria-describedby="hp-note" onSubmit={onSubmit}>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="h-what" className={labelClass}>
              What are you testing?
            </label>
            <select id="h-what" name="testing" className={selectClass} defaultValue={LHB_LIVE ? "plant" : "hall"}>
              {LHB_LIVE && <option value="plant">Chiller plant startup (Level 3)</option>}
              <option value="hall">Liquid cooling inside the data hall</option>
              <option value="elec">Electrical gear, like generators or UPS</option>
              <option value="unsure">Not sure yet</option>
            </select>
          </div>
          <div>
            <label htmlFor="h-mw" className={labelClass}>
              Load needed, in MW
            </label>
            <input id="h-mw" name="mw" inputMode="decimal" placeholder="For example, 14" aria-describedby="h-mw-help" className={fieldClass} />
            <p id="h-mw-help" className="mt-1.5 mb-0 text-[13px] leading-[1.6] text-muted">
              A rough number is fine.
            </p>
          </div>
          <div>
            <label htmlFor="h-date" className={labelClass}>
              Target test month
            </label>
            <input id="h-date" name="month" type="month" className={fieldClass} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="submit" className={btnClass("primary")}>
            Show a starting point
          </button>
        </div>
        <p id="hp-note" className="mt-3.5 mb-0 text-[13px] leading-[1.6] text-muted">
          This is a starting point, not a quote. <span className="ph-tag">Guide logic to confirm with PPS.</span>
        </p>
      </form>
      <div
        ref={recRef}
        id="rec"
        tabIndex={-1}
        aria-live="polite"
        hidden={!rec}
        className="on-dark relative mt-[18px] overflow-hidden rounded-card bg-ink p-[18px] pl-[23px] text-white before:absolute before:inset-y-0 before:left-0 before:w-[5px] before:bg-red"
      >
        {rec && (
          <>
            <h3 className="mb-1.5 text-[1.725rem]">{rec.t}</h3>
            <p className="mb-3.5 text-[15px] text-soft">{rec.b}</p>
            <p className="mb-3.5 text-[13px] text-gray">{rec.why}</p>
            <button type="button" onClick={send} className={btnClass("ghost-light", "sm")}>
              Request a quote
            </button>
          </>
        )}
      </div>
    </div>
  );
}
