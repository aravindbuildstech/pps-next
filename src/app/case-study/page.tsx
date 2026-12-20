import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ISecHead, PageHero, Sec } from "@/components/interior";
import { QuoteButton } from "@/components/quote";
import { CloseBand } from "@/components/sections";
import { BtnLink } from "@/components/ui";
import { rich } from "@/components/Rich";
import { caseStudy as page } from "@/content/case-study";
import { LHB_LIVE } from "@/lib/flags";
import { cn } from "@/lib/cn";

/* Source: the generic Liquid Heat Bank™ case study PDF only (never the Vantage WI1 version). Kept out of nav, footer and Home
   until LHB_LIVE; the URL still opens. Illustrations by Devin, with the legends rebuilt as HTML. */
export const metadata: Metadata = {
  title: page.meta.title,
  ...(LHB_LIVE ? {} : { robots: { index: false, follow: false } }),
};

const SIZES = "(min-width:1200px) 680px, (min-width:960px) 55vw, 100vw";
/** Cutaway drawings for the comparison cards, in the same order as caseStudy.compare.cards. */
const CUTAWAYS = [
  { name: "cs-cutaway-conventional", w: 1448, h: 1086 },
  { name: "cs-cutaway-liquid-heat-bank", w: 1446, h: 1088 },
];

function Art({ name, w, h, alt, eager, className }: { name: string; w: number; h: number; alt: string; eager?: boolean; className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/assets/case-study/${name}.webp`}
      srcSet={`/assets/case-study/${name}-800.webp 800w, /assets/case-study/${name}.webp ${w}w`}
      sizes={SIZES}
      width={w}
      height={h}
      alt={alt}
      decoding="async"
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={cn("block h-auto w-full rounded-card", className)}
    />
  );
}

/** Numbered key that matches the callouts in a drawing. */
function Key({ items, lg }: { items: ReactNode[] | [ReactNode, ReactNode][]; lg?: boolean }) {
  return (
    <ol className="m-0 grid list-none gap-2 p-0">
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[24px_1fr] items-start gap-x-2.5 text-[15px] leading-[1.4]">
          <span aria-hidden="true" className="row-span-2 grid size-6 place-items-center rounded-full bg-ink font-cond text-[13px] leading-none font-bold text-white">
            {i + 1}
          </span>
          <span className="sr-only">{i + 1}. </span>
          {lg && Array.isArray(it) ? (
            <>
              <b className="block">{it[0]}</b>
              <span className="col-start-2 text-muted">{it[1]}</span>
            </>
          ) : (
            <span>{it as ReactNode}</span>
          )}
        </li>
      ))}
    </ol>
  );
}

const lbl = "font-cond text-sm leading-[1.3] font-semibold";

export default function CaseStudyPage() {
  return (
    <>
      <PageHero
        id="cs-title"
        gridClassName="lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(page.hero.breadcrumb) }]}
        eyebrow={rich(page.hero.eyebrow)}
        title={rich(page.hero.title)}
        lede={rich(page.hero.lede)}
        actions={
          <>
            <span className="review-only contents">
              <BtnLink href="#case-study-pdf" size="lg" data-placeholder-link data-track="case-study-pdf">
                Download the case study (PDF)
              </BtnLink>
              <span className="tbd">Waiting for a clean PDF export (current file says confidential)</span>
            </span>
            <QuoteButton interest="lhb" className="link-line cursor-pointer text-white hover:text-[#e8898a]" data-track="case-study-quote">
              {rich(page.hero.quoteLink)}
            </QuoteButton>
          </>
        }
        aside={
          <figure className="m-0">
            <Art name="cs-cutaway-liquid-heat-bank" w={1446} h={1088} alt={page.hero.imageAlt} eager />
          </figure>
        }
      />

      <Sec labelledBy="cs-what-title">
        <div className="grid gap-8 min-[960px]:grid-cols-[1.15fr_.85fr] min-[960px]:items-start min-[960px]:gap-12">
          <div className="rv">
            <ISecHead eyebrow={rich(page.what.eyebrow)} title={rich(page.what.title)} id="cs-what-title" />
            <ol className="m-0 list-none p-0">
              {page.what.steps.map(({ title: b, text: t }, i) => (
                <li key={i} className="relative border-t border-card-line py-3.5 pl-11 last:border-b">
                  <span aria-hidden="true" className="absolute top-3.5 left-0 grid size-7 place-items-center rounded-full bg-ink font-cond text-sm leading-none font-bold text-white">
                    {i + 1}
                  </span>
                  <b className="mb-0.5 block font-cond text-base leading-[1.3] font-semibold">{rich(b)}</b>
                  {rich(t)}
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4">
            <article className="rv rounded-card bg-ink p-6 text-white">
              <h3 className="mb-2.5 text-h3 text-white">{rich(page.what.result.title)}</h3>
              <p className="m-0">{rich(page.what.result.text)}</p>
            </article>
            <article className="rv rounded-card bg-paper p-6">
              <h3 className="mb-2.5 text-h3">{rich(page.what.meaning.title)}</h3>
              <p className="m-0">{rich(page.what.meaning.text)}</p>
            </article>
          </div>
        </div>
        <ul className="mt-8 mb-0 grid list-none gap-4 p-0 min-[700px]:grid-cols-2">
          {page.what.outcomes.map(({ title: b, text: s }) => (
            <li key={b} className="rv flex flex-col gap-1 rounded-card border border-card-line px-6 py-5">
              <b className="font-display text-[2rem] leading-none font-normal text-red">{rich(b)}</b>
              <span>{rich(s)}</span>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec labelledBy="cs-cmp-title" tone="b">
        <ISecHead eyebrow={rich(page.compare.eyebrow)} title={rich(page.compare.title)} id="cs-cmp-title" className="rv">
          <p className="text-muted">{rich(page.compare.lede)}</p>
        </ISecHead>
        <div className="grid gap-6">
          {page.compare.cards.map((card, i) => ({ ...card, ...CUTAWAYS[i] })).map((c) => (
            <figure key={c.name} className="rv m-0 grid gap-5 rounded-card border border-card-line bg-white p-5 min-[960px]:grid-cols-[1.2fr_1fr] min-[960px]:items-center min-[960px]:gap-8 min-[960px]:p-6">
              <Art name={c.name} w={c.w} h={c.h} alt={c.alt} className="rounded-md" />
              <figcaption>
                <h3 className="mb-1.5 text-h3">{rich(c.title)}</h3>
                <p className="mb-2.5 font-display text-[2rem] leading-none text-red">{rich(c.eq)}</p>
                <p className="mb-3.5">{rich(c.text)}</p>
                <Key items={c.key.map((k) => rich(k))} />
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 mb-0 max-w-[80ch] text-sm text-muted">
          {rich(page.compare.footnote)}
        </p>
      </Sec>

      <Sec labelledBy="cs-site-title">
        <ISecHead eyebrow={rich(page.site.eyebrow)} title={rich(page.site.title)} id="cs-site-title" className="rv">
          <p className="text-muted">{rich(page.site.lede)}</p>
        </ISecHead>
        <div className="grid gap-7 min-[960px]:grid-cols-[1.5fr_1fr] min-[960px]:items-start min-[960px]:gap-10">
          <figure className="rv m-0">
            <Art
              name="cs-site-layout"
              w={1446}
              h={1087}
              alt={page.site.imageAlt}
            />
          </figure>
          <div className="rv rounded-card bg-paper p-6">
            <h3 className="mb-3.5 text-h3">{rich(page.site.keyTitle)}</h3>
            <Key lg items={page.site.key.map((k): [ReactNode, ReactNode] => [rich(k.title), rich(k.text)])} />
            <h3 className="mt-[22px] mb-3.5 text-h3">{rich(page.site.linesTitle)}</h3>
            <ul className="m-0 grid list-none gap-1.5 p-0 text-[15px]">
              {page.site.lines.map(({ color: b, text: t }) => (
                <li key={b}>
                  <b className={cn(lbl, "mr-1.5")}>{rich(b)}</b> {rich(t)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 mb-0 max-w-[80ch] text-sm text-muted">
          {rich(page.site.footnote)}
        </p>
      </Sec>

      <Sec labelledBy="cs-ph-title" tone="dark">
        <ISecHead dark eyebrow={rich(page.phases.eyebrow)} title={rich(page.phases.title)} id="cs-ph-title" className="rv">
          <p className="max-w-[60ch] text-soft">{rich(page.phases.lede)}</p>
        </ISecHead>
        <div className="grid gap-5 min-[960px]:grid-cols-[1.2fr_1fr] min-[960px]:items-start min-[960px]:gap-7">
          <article className="rv rounded-card border border-line-slate bg-slate-raised p-[26px] [&_p]:text-soft [&>p]:mb-[17px] [&>p:last-child]:mb-0">
            <p className={cn(lbl, "!mb-1 !text-gray")}>{rich(page.phases.one.label)}</p>
            <h3 className="mb-2.5 text-h3 text-white">{rich(page.phases.one.title)}</h3>
            <p>{rich(page.phases.one.text)}</p>
            <figure className="m-0 mt-2 rounded-card bg-[#e1e1e1] p-4">
              <Art name="cs-units-to-chiller" w={1374} h={582} alt={page.phases.one.imageAlt} className="rounded-none" />
              <figcaption className="mt-2.5 text-sm text-ink">
                <b className={cn(lbl, "block")}>{rich(page.phases.one.captionTitle)}</b>
                {rich(page.phases.one.caption)}
              </figcaption>
            </figure>
          </article>
          <article className="rv rounded-card border border-line-slate bg-slate-raised p-[26px] [&_p]:text-soft [&>p]:mb-[17px] [&>p:last-child]:mb-0">
            <p className={cn(lbl, "!mb-1 !text-gray")}>{rich(page.phases.two.label)}</p>
            <h3 className="mb-2.5 text-h3 text-white">{rich(page.phases.two.title)}</h3>
            {page.phases.two.paragraphs.map((t) => (
              <p key={t}>{rich(t)}</p>
            ))}
          </article>
        </div>
      </Sec>

      <Sec labelledBy="cs-run-title">
        <ISecHead center eyebrow={rich(page.run.eyebrow)} title={rich(page.run.title)} id="cs-run-title" className="rv">
          <p className="text-muted">{rich(page.run.lede)}</p>
        </ISecHead>
        <ol className="m-0 grid list-none gap-4 p-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {page.run.steps.map(({ title: h, label: b, text: p }, i, all) => (
            <li key={i} className={cn("rv rounded-card p-6", i === all.length - 1 ? "bg-ink text-white" : "bg-paper")}>
              <h3 className={cn("mb-1 text-h3", i === all.length - 1 && "text-white")}>{rich(h)}</h3>
              <b className={cn(lbl, "mb-2 block")}>{rich(b)}</b>
              <p className="m-0 text-[15px]">{rich(p)}</p>
            </li>
          ))}
        </ol>
      </Sec>

      <CloseBand
        id="cs-contact"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="lhb"
      />
    </>
  );
}
