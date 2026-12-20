import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CloseBand } from "@/components/sections";
import { HeroPhoto, ISecHead, LineIcon, PageHero, RelatedNav, Sec } from "@/components/interior";
import { BtnLink, Eyebrow, TextLink } from "@/components/ui";
import { relatedItems, rich } from "@/components/Rich";
import { commissioningBundle as page } from "@/content/commissioning-bundle";
import { related } from "@/content/shared";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: page.meta.title };

function EqnRow({ icon, children, one }: { icon: "clipboardCheck" | "plug" | "circleCheck"; children: ReactNode; one?: boolean }) {
  return (
    <span
      className={cn(
        "grid grid-cols-[44px_1fr] items-center gap-x-4 rounded-card border px-5 py-4 font-display text-[34px] leading-none font-normal",
        one ? "border-red bg-red" : "border-white/22 bg-white/4",
      )}
    >
      <LineIcon name={icon} className={cn("size-11 rounded-lg p-2.5 text-white", one ? "bg-white/16" : "bg-white/8")} />
      <b className="block pt-[.08em] font-normal">{children}</b>
    </span>
  );
}

function EqnOp({ children }: { children: string }) {
  return (
    <i
      aria-hidden="true"
      className="relative z-10 -my-2 grid size-9 place-items-center justify-self-center rounded-full border border-white/40 bg-ink pb-0.5 font-cond text-[26px] leading-none font-medium not-italic"
    >
      {children}
    </i>
  );
}


export default function CommissioningBundlePage() {
  return (
    <>
      <PageHero
        id="bzp-title"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(page.hero.breadcrumbs[0]), href: "/rentals" }, { label: rich(page.hero.breadcrumbs[1]) }]}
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
              <span className="sr-only">{rich(page.hero.button.srSuffix)}</span>
            </BtnLink>
            <TextLink href={page.hero.link.href} className="text-white hover:text-[#e8898a]">
              {rich(page.hero.link.label)}
            </TextLink>
          </>
        }
        aside={
          <div
            role="img"
            aria-label={page.hero.equation.label}
            className="grid rounded-card border border-white/14 bg-near-black/80 p-5 font-bold"
          >
            <EqnRow icon="clipboardCheck">
              B<small className="text-[.72em]">ravo</small> Z<small className="text-[.72em]">ulu</small> C<small className="text-[.72em]">x</small>
            </EqnRow>
            <EqnOp>+</EqnOp>
            <EqnRow icon="plug">{rich(page.hero.equation.middle)}</EqnRow>
            <EqnOp>=</EqnOp>
            <EqnRow icon="circleCheck" one>
              {rich(page.hero.equation.result)}
            </EqnRow>
          </div>
        }
      />

      <Sec labelledBy="bzc-title">
        <ISecHead center eyebrow={rich(page.covers.eyebrow)} title={rich(page.covers.title)} id="bzc-title" className="rv" />
        <ul className="m-0 grid list-none gap-3.5 p-0 md:grid-cols-3">
          {page.covers.items.map((c) => (
            <li key={c.title} className="rv rounded-card border border-ink/22 border-t-3 border-t-ink bg-white p-5">
              <LineIcon name={c.icon} className="mb-4" />
              <h3 className="mb-2 text-h3">{rich(c.title)}</h3>
              <p className="m-0 text-[15px] leading-6 text-muted">{rich(c.text)}</p>
            </li>
          ))}
        </ul>
        <div className="review-only mt-8 rounded-card border border-line-lt bg-paper p-6">
          <Eyebrow muted>Scope</Eyebrow>
          <p className="m-0">
            <span className="ph-tag">Scope summary to come from Bravo Zulu Cx.</span> Placeholder for Bravo Zulu Cx&apos;s scope copy: phases, deliverables, and who
            does what.
          </p>
        </div>
      </Sec>

      <RelatedNav
        items={relatedItems([related.equipment, related.assetManagement, related.lhb])}
      />

      <CloseBand
        id="contact-bz"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="commissioning_bundle"
      />
    </>
  );
}
