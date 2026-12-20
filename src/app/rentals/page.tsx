import type { Metadata } from "next";
import { CloseBand } from "@/components/sections";
import { HeroAside, HeroPhoto, ISecHead, LineIcon, PageHero, RelatedNav, Sec, TickRows, cardClass } from "@/components/interior";
import { BtnLink, Eyebrow, Lhb, TextLink, Verify } from "@/components/ui";
import { relatedItems, rich } from "@/components/Rich";
import { rentals as page } from "@/content/rentals";
import { related } from "@/content/shared";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: page.meta.title };


export default function RentalsPage() {
  return (
    <>
      <PageHero
        id="r-hero-title"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(page.hero.breadcrumbs[0]) }, { label: rich(page.hero.breadcrumbs[1]) }]}
        eyebrow={rich(page.hero.eyebrow)}
        title={rich(page.hero.title)}
        lede={rich(page.hero.lede)}
        media={
          <HeroPhoto
            src="/assets/video/pps-library-racks-poster.webp"
            srcSet="/assets/hero/pps-library-racks-1000.webp 1000w, /assets/video/pps-library-racks-poster.webp 1920w"
            sizes="(max-width: 1023px) 180vw, 100vw"
          />
        }
        actions={
          <>
            <BtnLink href={page.hero.button.href} size="lg">
              {rich(page.hero.button.label)}
            </BtnLink>
            <TextLink href={page.hero.link.href} className="text-white hover:text-[#e8898a]">
              {rich(page.hero.link.label)}
            </TextLink>
          </>
        }
        aside={
          <HeroAside id="need-title" title={rich(page.hero.aside.title)}>
            <p className="mb-2.5 text-[15px] leading-6 text-soft">{rich(page.hero.aside.text)}</p>
            <TickRows dark size="sm" items={page.hero.aside.items.map((t) => rich(t))} />
          </HeroAside>
        }
      />

      <Sec id="how" labelledBy="r-how-title">
        <ISecHead center eyebrow={rich(page.how.eyebrow)} title={rich(page.how.title)} id="r-how-title" className="rv">
          <p>{rich(page.how.lede)}</p>
        </ISecHead>
        <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {page.how.steps.map((s, i) => (
            <li key={s.title} className={cn(cardClass(), "rv flex flex-col p-6")}>
              <LineIcon name={s.icon} className="mb-4" />
              <span className="mb-3.5 flex items-center gap-3 font-cond text-sm font-semibold tracking-[.02em] text-muted">
                <span aria-hidden="true" className="font-display text-[2.3rem] leading-none tracking-normal text-red">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {page.how.stepLabel}
                <span className="sr-only"> {i + 1}</span>
              </span>
              <h3 className="mb-2 text-h3">{rich(s.title)}</h3>
              <p className="mb-3.5 text-[15px] leading-6 text-muted">{rich(s.text)}</p>
              <p className="mt-auto mb-3.5 border-t border-line-lt pt-3 text-sm leading-[1.6] text-muted">
                <b className="mb-0.5 block font-cond font-semibold tracking-[.02em]">{page.how.youProvideLabel}</b>
                {rich(s.youProvide)}
              </p>
            </li>
          ))}
        </ol>
        <div className="rv mt-10 border-t border-line-lt pt-7">
          <h3 className="mb-1.5 text-h3">{rich(page.terms.title)}</h3>
          <p className="mb-4 text-muted">{rich(page.terms.lede)}</p>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {page.terms.items.map(({ label: l, title: h, text: p }) => (
              <li key={l} className={cn(cardClass(), "flex flex-col p-6")}>
                <span className="mb-2 block font-cond text-sm font-semibold tracking-[.02em] text-muted">{rich(l)}</span>
                <h3 className="mb-2 text-h3">{rich(h)}</h3>
                <p className="mb-3.5 text-[15px] leading-6 text-muted">{rich(p)}</p>
                <p className="review-only text-sm text-muted">
                  <b>{page.terms.typicalLengthLabel}</b> <span className="ph-tag">To confirm with PPS</span>
                  <Verify />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <Lhb>
        <Sec id="which" labelledBy="which-title" tone="b">
          <ISecHead center eyebrow={rich(page.which.eyebrow)} title={rich(page.which.title)} id="which-title" className="rv">
            <p>{rich(page.which.lede)}</p>
          </ISecHead>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="on-dark rv flex flex-col rounded-card border border-ink bg-ink p-7 text-white">
              <h3 className="mb-1.5 text-[2.3rem]">{rich(page.which.lhb.title)}</h3>
              <p className="mb-3.5 text-[15px] leading-6 text-gray">{rich(page.which.lhb.sub)}</p>
              <TickRows className="mb-5 [&_li]:border-white/14" items={page.which.lhb.items.map((t) => rich(t))} />
              <div className="mt-auto flex flex-wrap items-center gap-x-[22px] gap-y-3">
                <BtnLink href={page.which.lhb.button.href}>
                  <span>{rich(page.which.lhb.button.label)}</span>
                </BtnLink>
                <TextLink href={page.which.lhb.link.href} className="text-white hover:text-[#e8898a]">
                  {rich(page.which.lhb.link.label)}
                </TextLink>
              </div>
            </div>
            <div className="rv flex flex-col rounded-card border border-line-lt bg-white p-7">
              <h3 className="mb-1.5 text-[2.3rem]">{rich(page.which.standard.title)}</h3>
              <p className="mb-3.5 text-[15px] leading-6 text-muted">{rich(page.which.standard.sub)}</p>
              <TickRows className="mb-5" items={page.which.standard.items.map((t) => rich(t))} />
              <div className="mt-auto flex flex-wrap items-center gap-x-[22px] gap-y-3">
                {page.which.standard.links.map((l) => (
                  <TextLink key={l.href} href={l.href}>
                    {rich(l.label)}
                  </TextLink>
                ))}
              </div>
            </div>
          </div>
        </Sec>
      </Lhb>

      <Sec id="included" labelledBy="inc-title">
        <div className="grid items-start gap-14 lg:grid-cols-[1.86fr_1fr]">
          <div>
            <ISecHead center eyebrow={rich(page.included.eyebrow)} title={rich(page.included.title)} id="inc-title" className="rv">
              <p>
                {rich(page.included.lede)}{" "}
                <span className="review-only">Items marked Verify need a final check with PPS.</span>
              </p>
            </ISecHead>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
              {page.included.items.map(({ title: b, text: s }) => (
                <li key={b} className={cn(cardClass(), "rv px-5 py-[18px]")}>
                  <b className="mb-1 block font-bold">{rich(b)}</b>
                  <span className="block text-[15px] leading-[1.45] text-muted">{rich(s)}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="ni-title" className="rv rounded-card bg-paper p-6">
            <h3 id="ni-title" className="mb-3.5 text-h3">
              {rich(page.included.aside.title)}
            </h3>
            <p className="mb-4 text-[15px] leading-6 text-muted">{rich(page.included.aside.text)}</p>
            <TextLink href={page.included.aside.link.href}>{rich(page.included.aside.link.label)}</TextLink>
          </aside>
        </div>
      </Sec>

      <Sec id="bundle" labelledBy="bz-title" tone="dark">
        <div className="rv relative rounded-card border border-line-slate bg-slate p-8">
          <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
            <div>
              <Eyebrow dark>{rich(page.bundle.eyebrow)}</Eyebrow>
              <h2 id="bz-title" className="mb-[18px] text-[2.3rem] tracking-[.005em]">
                {rich(page.bundle.title)}
              </h2>
              <div aria-label={page.bundle.equation.label} role="img" className="mb-[22px] flex flex-wrap items-center gap-2 text-[15px] leading-6 font-bold">
                <span className="rounded-card border border-line-slate px-2.5 py-1.5">{rich(page.bundle.equation.parts[0])}</span>
                <i aria-hidden="true" className="text-gray not-italic">+</i>
                <span className="rounded-card border border-line-slate px-2.5 py-1.5">{rich(page.bundle.equation.parts[1])}</span>
                <i aria-hidden="true" className="text-gray not-italic">=</i>
                <span className="rounded-card border border-line-slate px-2.5 py-1.5">{rich(page.bundle.equation.parts[2])}</span>
              </div>
            </div>
            <div>
              <p className="mb-5 text-soft">{rich(page.bundle.text)}</p>
              <BtnLink href={page.bundle.button.href}>{rich(page.bundle.button.label)}</BtnLink>
            </div>
          </div>
        </div>
      </Sec>

      <RelatedNav
        items={relatedItems([related.equipment, related.assetManagement, related.lhb])}
      />

      <CloseBand
        id="r-contact"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="load_bank_rentals"
      />
    </>
  );
}
