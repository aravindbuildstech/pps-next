import type { Metadata } from "next";
import { BgVideo } from "@/components/BgVideo";
import { Leaders } from "@/components/about/Leaders";
import { CloseBand } from "@/components/sections";
import { ISecHead, PageHero, RelatedNav, Sec } from "@/components/interior";
import { BtnLink, btnClass } from "@/components/ui";
import { relatedItems, rich } from "@/components/Rich";
import { about } from "@/content/about";
import { related } from "@/content/shared";
import { cn } from "@/lib/cn";
import Link from "next/link";

export const metadata: Metadata = { title: about.meta.title };

export default function AboutPage() {
  return (
    <>
      <PageHero
        id="about-title"
        className="lg:min-h-[582px]"
        gridClassName="lg:grid-cols-[minmax(0,594px)]"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(about.hero.breadcrumb) }]}
        eyebrow={rich(about.hero.eyebrow)}
        title={rich(about.hero.title)}
        lede={rich(about.hero.lede)}
        media={
          <>
            <BgVideo name="pps-about-waves" className="absolute inset-0 -z-20" toggleClassName="bottom-5" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(180deg,rgb(26_26_26/.45)_0%,rgb(26_26_26/.19)_9.9%,rgb(26_26_26/0)_18%),linear-gradient(0deg,rgb(26_26_26/.9)_0%,rgb(26_26_26/.45)_16%,rgb(26_26_26/0)_32%),linear-gradient(90deg,rgb(26_26_26/.9)_0,rgb(26_26_26/.9)_40%,rgb(26_26_26/.45)_56%,rgb(26_26_26/0)_72%)]"
            />
          </>
        }
        actions={
          <>
            <BtnLink href={about.hero.button.href} size="lg">
              {rich(about.hero.button.label)}
            </BtnLink>
            <p className="review-only m-0 basis-full">
              <span className="ph-tag">Background video: blue light streaks (trial, Dec 14). Confirm the license before launch.</span>
            </p>
          </>
        }
      />

      <Sec id="leadership" labelledBy="who-title">
        <ISecHead eyebrow={rich(about.leadership.eyebrow)} title={rich(about.leadership.title)} id="who-title" className="rv">
          <p>{rich(about.leadership.lede)}</p>
        </ISecHead>
        <Leaders />
        <div className="rv mt-14 grid items-center gap-10 rounded-card border border-card-line bg-paper px-6 py-8 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-14 md:py-12">
          <p className="m-0 text-[clamp(1.125rem,1.6vw,1.3125rem)] leading-[1.55]">{rich(about.leadership.story)}</p>
          <ul aria-label={about.leadership.factsLabel} className="m-0 grid list-none grid-cols-[auto_1fr] gap-x-7 p-0">
            {about.leadership.facts.map(({ value: n, label: l }, i) => (
              <li key={n} className={cn("col-span-full grid grid-cols-subgrid items-center py-[18px] first:pt-0 last:pb-0", i > 0 && "border-t border-card-line")}>
                <span className="font-display text-5xl leading-none text-red">{rich(n)}</span>
                <span className="text-base leading-[1.45]">{rich(l)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <RelatedNav
        items={relatedItems([related.rentals, related.assetManagement, related.lhb])}
      />

      <CloseBand id="contact-about" eyebrow={rich(about.close.eyebrow)} title={rich(about.close.title)} sub={rich(about.close.sub)}>
        <Link href={about.close.button.href} className={btnClass("light", "md", "min-w-[220px] max-sm:w-full")}>
          {rich(about.close.button.label)}
        </Link>

      </CloseBand>
    </>
  );
}
