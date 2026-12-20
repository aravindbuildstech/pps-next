import Image from "next/image";
import Link from "next/link";
import { BgVideo } from "@/components/BgVideo";
import { CloseBand } from "@/components/sections";
import { ISecHead, PageHero, RelatedNav, Sec } from "@/components/interior";
import { BtnLink, Eyebrow, Lhb, LhbOff, Reg, TextLink, Verify } from "@/components/ui";
import { Helper } from "@/components/equipment/Helper";
import { Specs } from "@/components/equipment/Specs";
import { UnitFocus } from "@/components/equipment/UnitFocus";
import { LHB_LIVE } from "@/lib/flags";
import { LHB_SPECS, LOAD_BANKS, type UnitId } from "@/lib/units";
import { cn } from "@/lib/cn";

const tg = "flex items-center rounded-[4px] bg-paper px-2 py-1 font-cond text-xs leading-[1.2] font-semibold tracking-[.02em]";
const dl = "inline-flex min-h-11 items-center gap-2 border-b-2 border-current font-cond text-[15px] leading-6 font-semibold tracking-[.02em] no-underline hover:text-red";

function Kb({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("m-0 mb-3 list-none p-0", className)}>
      {items.map((k) => (
        <li key={k} className="relative my-1.5 py-1 pl-[18px] text-[15px] leading-[1.45] before:absolute before:top-3 before:left-0 before:size-[7px] before:bg-red">
          {k}
        </li>
      ))}
    </ul>
  );
}

const cardBase = "relative overflow-hidden rounded-card border border-card-line bg-white";
const linkedRing = "shadow-[0_0_0_3px_var(--color-ink)]";

function QuickIcon({ d }: { d: React.ReactNode }) {
  return (
    <svg className="mt-0.5 size-8 text-red" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
}

export function EquipmentView({ linked }: { linked?: UnitId }) {
  return (
    <>
      {linked && <UnitFocus cardId={`unit-${linked}`} />}
      <PageHero
        id="e-hero-title"
        crumbs={[{ label: "Home", href: "/" }, { label: "Equipment library" }]}
        eyebrow="Equipment library"
        title={
          <>
            Find the right unit.
            <br />
            Get the spec sheet
          </>
        }
        lede="Three units, each with key specs, a spec sheet or one-pager, and a request button. No account, no cart."
        media={
          <>
            <BgVideo name="pps-library-racks" className="absolute inset-0 -z-20" toggleClassName="bottom-5" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(180deg,rgb(17_17_17/.55)_0,rgb(17_17_17/0)_24%),linear-gradient(0deg,rgb(17_17_17/.6)_0,rgb(17_17_17/0)_28%),linear-gradient(90deg,rgb(17_17_17/.86)_0,rgb(17_17_17/.86)_40%,rgb(17_17_17/.5)_74%,rgb(17_17_17/.5)_100%)]" />
          </>
        }
        actions={
          <>
            <BtnLink href="#library" size="lg">
              Browse the fleet
            </BtnLink>
            <TextLink href="#helper" className="text-white hover:text-[#e8898a]">
              Not sure what you need?
            </TextLink>
          </>
        }
        aside={
          <nav aria-labelledby="jump-title" className="rounded-card border border-line-dk bg-near-black/80 p-[22px]">
            <h2 id="jump-title" className="mb-3 font-cond text-sm leading-[0.98] font-semibold tracking-[.005em] text-gray">
              Jump to a unit
            </h2>
            <ul className="m-0 grid list-none gap-2 p-0">
              {[
                ...(LHB_LIVE ? [{ href: "/equipment/liquid-heat-bank", b: <Reg />, s: "7 MW, heat" }] : []),
                { href: "/equipment/lc20", b: <>500 kW <span className="whitespace-nowrap">Liquid-Cooled</span> Load Bank</>, s: "Liquid-cooled" },
                { href: "/equipment/2805", b: <>500 kW <span className="whitespace-nowrap">Air-Cooled</span> Load Bank</>, s: "Air-cooled" },
              ].map((j) => (
                <li key={j.href}>
                  <Link
                    href={j.href}
                    className="group relative grid min-h-[52px] grid-cols-[1fr_auto] items-center gap-3 overflow-hidden rounded-[6px] border border-line-dk px-3.5 py-2.5 text-white no-underline hover:border-white/50 before:absolute before:inset-y-0 before:left-0 before:w-1 before:origin-bottom before:scale-y-0 before:bg-red before:transition-transform before:duration-250 hover:before:scale-y-100"
                  >
                    <b className="block font-bold">{j.b}</b>
                    <small className="block text-[13px] leading-[1.6] text-gray">{j.s}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section id="library" aria-labelledby="lib-title" className="scroll-mt-[var(--head-h)] bg-white py-14 sm:py-20">
        <div className="wrap">
          <ISecHead eyebrow="The fleet" title="The fleet, at a glance" id="lib-title" className="rv">
            <Lhb>
              <p>
                The <Reg /> leads for chiller plant testing. Two load banks cover liquid-cooled and electrical tests inside the hall.
              </p>
            </Lhb>
            <LhbOff>
              <p>Two load banks cover liquid-cooled and electrical tests inside the hall.</p>
            </LhbOff>
          </ISecHead>

          <Lhb>
            <ul className="m-0 list-none p-0">
              <li id="unit-lhb" className={cn(cardBase, "grid scroll-mt-[calc(var(--head-h)+16px)] md:grid-cols-[1.05fr_1fr]", linked === "lhb" && linkedRing)}>
                <div className="relative grid min-h-[260px] place-items-center bg-ink bg-cover bg-center md:min-h-[380px] [background-image:linear-gradient(rgb(8_10_16/.28),rgb(8_10_16/.28)),url(/assets/lhb/lhb-card-streaks.webp)]">
                  <Image
                    src="/img/lhb-render.webp"
                    width={1300}
                    height={771}
                    alt="Concept render of the Liquid Heat Bank™ trailer, a white container with the Liquid Heat Bank™ logo"
                    sizes="(max-width: 767px) 92vw, 540px"
                    className="h-auto w-[92%] max-w-[560px]"
                  />
                  <span className="ph-tag absolute bottom-3 left-3">Concept render</span>
                </div>
                <div className="flex flex-col justify-center px-6 py-8 md:px-11 md:py-10">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className={cn(tg, "bg-red text-white")}>Heat bank</span>
                    <span className={tg}>Chiller plant load</span>
                  </div>
                  <h3 className="mb-3 text-h3">
                    <Reg />
                  </h3>
                  <Kb
                    items={[
                      "7 MW of nominal thermal capacity per trailer",
                      "Up to 4 trailers network as 7, 14, 21, or 28 MW and run as one system",
                      "Parks outside and heats chiller plant water the way GPUs would",
                    ]}
                  />
                  <Specs specs={LHB_SPECS} label={<Reg />} open={linked === "lhb"} className="self-start" />
                  <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5 pt-3">
                    <BtnLink href="/liquid-heat-bank" size="sm">
                      <span>
                        See the <Reg />
                      </span>
                    </BtnLink>
                    <Link href="/lhb-one-pager" className={dl}>
                      Read the one-pager
                      <span className="sr-only">
                        : <Reg />
                      </span>
                    </Link>
                  </div>
                </div>
              </li>
            </ul>
          </Lhb>

          <div id="also" className={cn(LHB_LIVE && "mt-10 border-t border-line-lt pt-7")}>
            <h3 id="also-title" className="mb-1 text-h3">
              {LHB_LIVE ? "Also available" : "Load banks"}
            </h3>
            <p className="mb-[18px] text-[15px] leading-6 text-muted">Standard load banks for tests inside the hall, each with the OEM spec sheet attached.</p>
            <ul aria-labelledby="also-title" className="m-0 grid list-none gap-6 p-0">
              {LOAD_BANKS.map((u) => {
                const full = `500 kW ${u.name} Load Bank`;
                return (
                  <li
                    key={u.id}
                    id={`unit-${u.id}`}
                    className={cn(cardBase, "grid scroll-mt-[calc(var(--head-h)+16px)] md:grid-cols-[2fr_3fr]", linked === u.id && linkedRing)}
                  >
                    <div className="relative min-h-[300px] overflow-hidden border-b border-line-lt bg-paper md:min-h-[400px] md:border-r md:border-b-0">
                      <Image src={u.img.src} width={u.img.w} height={u.img.h} alt={u.img.alt} sizes="(max-width: 767px) 90vw, 454px" className="absolute inset-0 size-full object-contain px-9 py-7" />
                      <span className="ph-tag absolute bottom-3 left-3">{u.ph}</span>
                    </div>
                    <div className="flex flex-col justify-center px-6 py-8 min-[1100px]:grid min-[1100px]:grid-cols-2 min-[1100px]:[grid-template-areas:'tags_more''title_spec''kb_spec''act_act'] min-[1100px]:grid-rows-[auto_auto_1fr_auto] min-[1100px]:gap-x-10 md:px-9">
                      <div className="mb-3 flex flex-wrap gap-2 [grid-area:tags]">
                        {u.tags.map((t) => (
                          <span key={t} className={tg}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="mb-3 text-h3 [grid-area:title]">
                        500 kW <span className="whitespace-nowrap">{u.name}</span> Load Bank
                      </h3>
                      <Kb items={u.kb} className="mb-2 [grid-area:kb] [&>li]:my-1" />
                      <div className="contents min-[1100px]:block min-[1100px]:[grid-area:more/more/spec/spec]">
                        <Specs specs={u.specs} label={full} wideOpen open={linked === u.id} className="min-[1100px]:mb-1 min-[1100px]:min-h-8" />
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-x-[18px] gap-y-2.5 pt-4 [grid-area:act]">
                        <BtnLink href={`/contact?interest=load_bank_rentals&unit=${u.id}`} size="sm">
                          Request a quote<span className="sr-only">: {full}</span>
                        </BtnLink>
                        <a className={dl} href={u.pdf} download type="application/pdf">
                          Spec sheet (PDF)<span className="sr-only">: {full}</span>
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-card border border-card-line bg-white px-6 py-[22px]">
            <div>
              <Eyebrow>Not listed</Eyebrow>
              <h3 className="mb-1 text-h3">Need a size or type you don&apos;t see?</h3>
              <p className="m-0 text-muted">The fleet grows with new product lines. Tell us the load and we&apos;ll check what&apos;s available.</p>
            </div>
            <TextLink href="/contact?interest=load_bank_rentals">Talk to us</TextLink>
          </div>
          <p className="mt-[18px] mb-0 max-w-[656px] text-[13px] leading-[1.6] text-muted">Spec sheets are the OEM&apos;s PDFs. The bullets on each card are our short summary.</p>
        </div>
      </section>

      <Sec id="helper" labelledBy="e-hp-title" tone="b">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1.22fr)] lg:gap-x-10 lg:gap-y-0">
          <div className="rv">
            <Eyebrow>Not sure what you need?</Eyebrow>
            <h2 id="e-hp-title" className="mb-[.5em]">
              Tell us the MW
              <br />
              and the timeline
            </h2>
            <p className="mb-[17px] text-muted">Answer three questions and we&apos;ll point you to a starting unit. Our team confirms the fit before anything ships.</p>
            <ul aria-label="Quick guide" className="mt-6 mb-0 list-none p-0">
              {[
                ...(LHB_LIVE
                  ? [
                      {
                        icon: <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
                        b: "Testing a chiller plant",
                        s: (
                          <>
                            <Reg />, 7 MW per trailer
                          </>
                        ),
                      },
                    ]
                  : []),
                {
                  icon: <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />,
                  b: "Testing liquid cooling in the hall",
                  s: (
                    <>
                      500 kW Liquid-Cooled Load Banks
                      <Verify />
                    </>
                  ),
                },
                {
                  icon: (
                    <>
                      <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                      <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                      <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                    </>
                  ),
                  b: "Testing electrical gear",
                  s: "500 kW Air-Cooled Load Banks",
                },
              ].map((q, i) => (
                <li key={q.b} className={cn("grid grid-cols-[72px_1fr] items-start gap-x-4 gap-y-1.5 py-4 text-[15px] leading-6 first:pt-0 sm:grid-cols-[103px_1fr]", i > 0 && "border-t border-line-lt")}>
                  <span className="flex justify-center">
                    <QuickIcon d={q.icon} />
                  </span>
                  <span className="flex flex-col gap-0.5 pt-0.5 text-muted">
                    <b className="text-ink/85">{q.b}</b>
                    <span>{q.s}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden="true" className="hidden bg-gray lg:block" />
          <Helper />
        </div>
      </Sec>

      <RelatedNav
        tone="a"
        items={[
          { href: "/rentals", title: "Load bank rentals", sub: "How renting works, terms, and what is included" },
          { href: "/asset-management", title: "Asset management", sub: "Storage, upkeep, and shipping for units you own" },
          ...(LHB_LIVE ? [{ href: "/liquid-heat-bank", title: <Reg />, sub: "7 MW of heat per trailer for chiller plant testing" }] : []),
        ]}
      />

      <CloseBand
        id="e-contact"
        eyebrow="Equipment library"
        title="Tell us what you're testing"
        sub="Pick a unit and your dates. Not sure which one fits? Leave it blank and describe the test."
        interest="load_bank_rentals"
      />
    </>
  );
}
