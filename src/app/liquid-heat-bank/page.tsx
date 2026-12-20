import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "@/components/lhb/lhb-art.css";
import { advIcons } from "@/components/lhb/art";
import { Compare } from "@/components/lhb/Compare";
import { CountUp } from "@/components/lhb/CountUp";
import { Loop } from "@/components/lhb/Loop";
import { Crumbs, ISecHead, RelatedNav, Sec, TickRows } from "@/components/interior";
import { QuoteButton } from "@/components/quote";
import { CloseBand } from "@/components/sections";
import { Eyebrow, Verify, btnClass } from "@/components/ui";
import { relatedItems, rich } from "@/components/Rich";
import { liquidHeatBank as page } from "@/content/liquid-heat-bank";
import { related } from "@/content/shared";
import { LHB_LIVE } from "@/lib/flags";
import { cn } from "@/lib/cn";
import { Fragment } from "react";

export const metadata: Metadata = {
  title: page.meta.title,
  /* LHB_LIVE: LHB-only routes stay out of search until launch */
  ...(LHB_LIVE ? {} : { robots: { index: false, follow: false } }),
};


function Trailer() {
  return (
    <svg className="block h-auto w-[calc((100%-15px)/4)] max-w-[52px] flex-none overflow-visible" viewBox="0 0 52 16" focusable="false">
      <rect x="1" y="1" width="50" height="14" rx="1.5" fill="#fff" stroke="var(--color-ink)" strokeWidth="1.5" className="forced-colors:fill-[Canvas] forced-colors:stroke-[CanvasText]" />
      <path d="M1 3.5H51M1 12.5H51" stroke="var(--color-ink)" strokeWidth=".75" />
      <path d="M6 4.5V11.5M10 4.5V11.5M14 4.5V11.5M18 4.5V11.5M22 4.5V11.5M26 4.5V11.5M30 4.5V11.5M34 4.5V11.5" stroke="var(--color-muted)" strokeWidth=".75" opacity=".6" />
      <path d="M39 1.8V14.2M45 3.5V12.5" stroke="var(--color-ink)" strokeWidth="1" />
      <path d="M41.5 5V11M48.5 5V11" stroke="var(--color-muted)" strokeWidth=".75" />
    </svg>
  );
}

const darkTicks = "[&_li]:border-line-slate [&_li]:py-3 [&_li]:text-soft [&_li_span:first-child]:top-[21px]";

export default function LiquidHeatBankPage() {
  return (
    <>
      {/* Hero: wave background, headline on three lines, container art on the right; then the 7 MW row */}
      <section aria-labelledby="lhb-title" data-hero className="on-dark relative isolate overflow-hidden bg-[#05070d] py-12 text-white lg:min-h-[520px]">
        <div aria-hidden="true" className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/lhb/lhb-hero-wave-1920.webp"
            srcSet="/assets/lhb/lhb-hero-wave-1000.webp 1000w, /assets/lhb/lhb-hero-wave-1920.webp 1920w"
            sizes="100vw"
            width={1920}
            height={1080}
            alt=""
            decoding="async"
            className="block size-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,13,.78)_0%,rgba(5,7,13,.74)_calc(50%+300px),rgba(5,7,13,.5)_100%)]" />
        </div>
        <div className="wrap relative z-[1]">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: rich(page.hero.breadcrumb) }]} />
          <div className="grid items-center gap-6 lg:grid-cols-[max-content_minmax(0,1fr)] lg:gap-0">
            <div className="relative z-[2] lg:col-start-1 lg:row-start-1">
              <Eyebrow dark>{rich(page.hero.eyebrow)}</Eyebrow>
              <h1 id="lhb-title" tabIndex={-1} className="m-0 text-[clamp(3rem,7.16vw,6.44rem)] leading-[0.95] uppercase focus:outline-none lg:text-[calc(min(1136px,100vw-64px)*.0907)] lg:[text-shadow:0_0_18px_rgba(17,19,24,.85),0_0_42px_rgba(17,19,24,.6),0_2px_6px_rgba(17,19,24,.8)] forced-colors:[text-shadow:none]">
                {page.hero.title.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    <span className="lg:block lg:whitespace-nowrap">{rich(line)}</span>
                  </Fragment>
                ))}
              </h1>
            </div>
            <figure className="m-0 max-w-[640px] lg:col-start-2 lg:row-start-1 lg:-ml-[calc(min(1136px,100vw-64px)*.0907*.55)] lg:max-w-none lg:justify-self-end">
              <Image
                src="/assets/lhb/lhb-container.webp"
                width={1300}
                height={771}
                priority
                sizes="(max-width: 1023px) 92vw, 564px"
                alt={page.hero.imageAlt}
                className="block h-auto w-full object-contain lg:h-[calc(min(1136px,100vw-64px)*.0907*2.85+41px)] lg:w-auto lg:max-w-full"
              />
            </figure>
          </div>

          <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-8 xl:grid-cols-[auto_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)_auto] xl:gap-0">
            <div className="flex h-[76px] min-w-[152px] sm:h-[92px] items-center justify-center justify-self-start rounded-btn bg-red px-[18px] lg:h-[108px] xl:col-start-1 xl:row-start-1">
              <p aria-hidden="true" className="m-0 translate-y-[.04em] font-display text-[50px] leading-none tracking-[.01em] whitespace-pre sm:text-[60px] xl:text-[68px]">
                <b className="font-bold">
                  <CountUp to={page.hero.bigNumber} />
                </b>{" "}
                {page.hero.bigUnit}
              </p>
            </div>
            <p className="m-0 max-w-[24rem] text-[1.0625rem] leading-[1.5] text-soft xl:col-start-2 xl:row-start-1 xl:justify-self-center xl:px-6 xl:text-base xl:leading-[1.55]">
              <span className="sr-only">{page.hero.statSr}</span>
              {rich(page.hero.statText)}
            </p>
            <ul className="m-0 grid list-none grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] p-0 lg:col-span-2 lg:row-start-2 xl:contents">
              {page.hero.stats.map(({ value, label }, i) => (
                <li key={i} className={cn("flex min-w-0 flex-col gap-1.5 px-3.5 py-0.5 xl:row-start-1 xl:border-l xl:border-line-slate xl:px-[18px]", i ? "border-l border-line-slate" : "pl-0")}>
                  <b className="block font-display text-[26px] leading-none font-normal tracking-[.01em] text-balance sm:text-[32px]">
                    {value.length === 1
                      ? rich(value[0])
                      : value.map((v, j) => (
                          <Fragment key={j}>
                            {j > 0 && " "}
                            <span className="block">{rich(v)}</span>
                          </Fragment>
                        ))}
                  </b>
                  <span className="block text-[13px] leading-[1.4] text-nav">{rich(label)}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-stretch gap-2.5 text-center sm:w-max sm:items-center sm:justify-self-start lg:col-start-3 lg:row-start-1 lg:justify-self-end xl:col-start-6 xl:self-stretch xl:justify-center xl:border-l xl:border-line-slate xl:py-1.5 xl:pl-6">
              <QuoteButton interest="lhb" className={btnClass("primary", "md", "lg:min-h-16 lg:max-w-[200px] lg:flex-col lg:gap-0 lg:px-[26px] lg:py-2.5 lg:leading-[1.2]")} data-track="lhb-hero-scope">
                <span className="lg:block">{rich(page.hero.cta[0])}</span> <span className="lg:block lg:whitespace-nowrap">{rich(page.hero.cta[1])}</span>
              </QuoteButton>
              <Link href={page.hero.link.href} className="link-line self-center text-white" data-track="lhb-hero-specs">
                {rich(page.hero.link.label)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Sec labelledBy="lv-ph-title" className="bg-paper">
        <ISecHead center eyebrow={rich(page.phases.eyebrow)} title={rich(page.phases.title)} id="lv-ph-title" className="rv" />
        <ol className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
          {page.phases.items.map(({ title: h, text: p }, i) => {
            const n = String(i + 1).padStart(2, "0");
            return (
            <li key={n} className="rv rounded-card border border-card-line bg-white p-[26px]">
              <p className="mb-3 flex items-center gap-2.5 font-cond text-sm leading-[1.3] font-semibold tracking-[.02em] text-muted">
                {page.phases.label}
                <span className={cn("grid size-9 place-items-center rounded-full text-sm leading-none font-bold tracking-normal text-white shadow-[0_0_0_2px_#cfcccc]", i ? "bg-red" : "bg-step-blue")}>{n}</span>
              </p>
              <h3 className="mb-2.5 text-[1.667rem]">{rich(h)}</h3>
              <p className="m-0 max-w-[60ch] leading-[1.55]">{rich(p)}</p>
            </li>
            );
          })}
        </ol>
      </Sec>

      <Sec labelledBy="lv-adv-title">
        <ISecHead center eyebrow={rich(page.advantages.eyebrow)} title={rich(page.advantages.title)} id="lv-adv-title" className="rv" />
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {page.advantages.items.map(({ title: h, text: p }, i) => (
            <li key={h} className="rv rounded-b-card border-t-3 border-red bg-paper p-6">
              <svg
                className="mb-4 size-8 text-red"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                dangerouslySetInnerHTML={{ __html: advIcons[i] }}
              />
              <h3 className="mb-2 text-2xl">{rich(h)}</h3>
              <p className="m-0 leading-normal">{rich(p)}</p>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec id="how-it-works" labelledBy="how-title" tone="dark">
        <ISecHead dark eyebrow={rich(page.how.eyebrow)} title={rich(page.how.title)} id="how-title" className="rv mb-0 [&_.eyebrow]:text-soft">
          <p>{rich(page.how.lede)}</p>
        </ISecHead>
        <Loop />
      </Sec>

      <section id="compare" aria-labelledby="cmp-title" className="bg-white py-14 sm:py-20">
        <div className="wrap">
          <div className="rv mb-5">
            <Eyebrow>{rich(page.compare.eyebrow)}</Eyebrow>
            <h2 id="cmp-title" className="mb-0 lg:whitespace-nowrap">
              {rich(page.compare.title)}
            </h2>
          </div>
          <Compare
            intro={
              <p className="m-0 max-w-[60ch] text-muted">{rich(page.compare.intro)}</p>
            }
          />
          <p className="mt-6 mb-0 text-[13px] leading-[1.6] text-muted">{rich(page.compare.footnote)}</p>
          <p className="review-only mt-2 mb-0 text-[13px] leading-[1.6] text-muted">
            Review note: ratios from the PPS team (7 MW = 1 trailer vs about 14 load banks; 28 MW = 4 trailers vs about 56). Confirm before launch.
          </p>
        </div>
      </section>

      <Sec labelledBy="lv-mod-title" className="bg-paper">
        <div className="rv mb-8 grid items-end gap-x-12 md:grid-cols-[1fr_minmax(0,380px)]">
          <div>
            <Eyebrow muted>{rich(page.capacity.eyebrow)}</Eyebrow>
            <h2 id="lv-mod-title" className="mb-[.5em]">
              {rich(page.capacity.title)}
            </h2>
          </div>
          <figure className="m-0 max-w-[380px] md:row-span-2">
            <Image src="/img/lhb-render.webp" alt="" width={1300} height={771} sizes="380px" className="block h-auto w-full" />
          </figure>
        </div>
        <ul aria-label={page.capacity.listLabel} className="m-0 grid list-none grid-cols-2 gap-5 p-0 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="rv flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-card border border-card-line bg-white px-[18px] py-5">
              <span className="block font-display text-[clamp(3.5rem,5.83vw,5.25rem)] leading-none whitespace-nowrap text-red">
                {n * 7}
                <small className="ml-2 font-cond text-[clamp(1.1rem,1.6vw,1.4rem)] font-semibold text-muted">MW</small>
              </span>
              <Verify />
              <span className="block basis-full font-cond text-base leading-[1.3] font-semibold text-muted">
                {n} {n > 1 ? page.capacity.units : page.capacity.unit}
              </span>
              <span aria-hidden="true" className="mt-3 flex basis-full gap-[5px]">
                {Array.from({ length: n }, (_, i) => (
                  <Trailer key={i} />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec id="specs" labelledBy="spec-title" tone="dark">
        <div className="rv mb-8 max-w-[760px]">
          <Eyebrow dark className="text-soft">
            {rich(page.specs.eyebrow)}
          </Eyebrow>
          <h2 id="spec-title" className="mb-[.5em]">
            {rich(page.specs.title)}
          </h2>
          <p className="mt-2.5 mb-0 leading-[1.6] text-gray">{rich(page.specs.lede)}</p>
        </div>
        <div className="rv mt-2 grid items-start gap-14 lg:grid-cols-[1.4fr_1fr]">
          <table className="w-full border-collapse text-[15px] leading-[1.45]">
            <caption className="sr-only">{page.specs.tableCaption}</caption>
            <tbody>
              {page.specs.rows.map(({ label: k, value: v }, i) => (
                <tr key={i} className="border-t border-line-slate">
                  <th scope="row" className="w-[46%] py-3 pr-4 text-left align-top font-normal text-gray">
                    {rich(k)}
                  </th>
                  <td className="py-3 align-top font-semibold">{rich(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <aside aria-labelledby="comp-title" className="rounded-card border border-line-slate bg-slate-raised px-7 pt-7 pb-5">
            <h3 id="comp-title" className="mb-2 text-h3">
              {rich(page.specs.compliance.title)}
            </h3>
            <TickRows dark className={darkTicks} items={page.specs.compliance.items.map((t) => rich(t))} />
          </aside>
        </div>
        <div className="rv mt-16">
          <h3 id="deploy-title" className="mb-3.5 text-h3">
            {rich(page.specs.deploy.title)}
          </h3>
          <TickRows
            dark
            className={cn(darkTicks, "md:columns-2 md:gap-14 [&_li]:break-inside-avoid")}
            items={page.specs.deploy.items.map((t) => rich(t))}
          />
        </div>
      </Sec>

      <RelatedNav
        items={relatedItems([related.equipment, related.rentals, related.assetManagement])}
      />

      <CloseBand
        id="contact-lhb"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="lhb"
      />
    </>
  );
}
