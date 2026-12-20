import type { Metadata } from "next";
import Image from "next/image";
import { ISecHead, PageHero, Sec, TickRows } from "@/components/interior";
import { CloseBand } from "@/components/sections";
import { BtnLink } from "@/components/ui";
import { rich } from "@/components/Rich";
import { lhbOnePager as page } from "@/content/lhb-one-pager";
import { LHB_LIVE } from "@/lib/flags";

export const metadata: Metadata = {
  title: page.meta.title,
  ...(LHB_LIVE ? {} : { robots: { index: false, follow: false } }),
};

const card = "rv rounded-card border border-line-lt border-t-4 border-t-red bg-white p-6";
const cardH = "mb-2.5 text-h3";

export default function OnePagerPage() {
  return (
    <>
      <PageHero
        id="op-title"
        gridClassName="lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(page.hero.breadcrumbs[0]), href: "/liquid-heat-bank" }, { label: rich(page.hero.breadcrumbs[1]) }]}
        eyebrow={rich(page.hero.eyebrow)}
        title={rich(page.hero.title)}
        lede={
          <>
            Read the short version here<span className="review:hidden">.</span>
            <span className="review-only">
              , then download the PDF to share with your team. <span className="tbd">Placeholder</span>
            </span>
          </>
        }
        actions={
          <>
            <BtnLink href={page.hero.button.href} size="lg">
              {rich(page.hero.button.label)}
              <span className="sr-only">{rich(page.hero.button.srSuffix)}</span>
            </BtnLink>
            <span className="review-only contents">
              <BtnLink href="#lhb-one-pager-pdf" variant="ghost-light" size="lg" data-placeholder-link>
                One-pager (PDF)
              </BtnLink>
              <span className="tbd">PDF to come from PPS</span>
            </span>
          </>
        }
        aside={
          <figure className="relative m-0 grid place-items-center rounded-card border border-line-dk bg-[#111] p-7">
            <Image
              src="/img/lhb-render.webp"
              width={1300}
              height={771}
              priority
              sizes="(max-width: 1023px) 92vw, 486px"
              alt={page.hero.imageAlt}
              className="h-auto w-full"
            />
            <span className="ph-tag absolute top-3 left-3">Concept render</span>
          </figure>
        }
      />

      <Sec labelledBy="op-sum-title">
        <ISecHead center eyebrow={rich(page.summary.eyebrow)} title={rich(page.summary.title)} id="op-sum-title" className="rv" />
        <div className="grid gap-4 min-[960px]:grid-cols-3">
          <article className={card}>
            <h3 className={cardH}>{rich(page.summary.what.title)}</h3>
            {page.summary.what.paragraphs.map((t) => (
              <p key={t} className="mb-2.5 text-muted">
                {rich(t)}
              </p>
            ))}
          </article>
          <article className={card}>
            <h3 className={cardH}>{rich(page.summary.why.title)}</h3>
            <TickRows items={page.summary.why.items.map((t) => rich(t))} />
          </article>
          <article className={card}>
            <h3 className={cardH}>{rich(page.summary.figures.title)}</h3>
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {page.summary.figures.items.map(({ value: b, label: s }, i) => (
                <li key={i} className="grid grid-cols-[96px_1fr] items-baseline gap-2.5 border-b border-line-lt pb-2">
                  <b className="font-display text-[2.012rem] leading-none font-normal">{rich(b)}</b>
                  <span className="text-[15px] text-muted">{rich(s)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Sec>

      <CloseBand
        id="contact-op"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="lhb"
      />
    </>
  );
}
