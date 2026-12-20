import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { BgVideo } from "@/components/BgVideo";
import { QuoteButton } from "@/components/quote";
import { CheckRows, CloseBand, NumKey, SecHead, Ticks } from "@/components/sections";
import { ServiceTabs, type Panel } from "@/components/home/ServiceTabs";
import { BtnLink, Eyebrow, ExtIcon, Lhb, TextLink, btnClass } from "@/components/ui";
import { live, rich } from "@/components/Rich";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const SEC = "py-[72px] lg:py-28";

// Hero scrim: darker on the left behind the copy, light top and bottom vignettes. Desktop only; phones show a short video band.
const HERO_SCRIM =
  "lg:[background:radial-gradient(46%_62%_at_24%_54%,rgb(16_14_15/.22)_0,rgb(16_14_15/.12)_45%,rgb(16_14_15/0)_100%),linear-gradient(90deg,rgb(16_14_15/.86)_0,rgb(16_14_15/.86)_38%,rgb(16_14_15/.43)_55%,rgb(16_14_15/0)_72%),linear-gradient(180deg,rgb(16_14_15/.42)_0,rgb(16_14_15/0)_16%),linear-gradient(0deg,rgb(16_14_15/.5)_0,rgb(16_14_15/0)_45%)] min-[1024px]:max-[1399px]:[background:radial-gradient(46%_62%_at_24%_54%,rgb(16_14_15/.22)_0,rgb(16_14_15/.12)_45%,rgb(16_14_15/0)_100%),linear-gradient(90deg,rgb(16_14_15/.86)_0,rgb(16_14_15/.86)_56%,rgb(16_14_15/.43)_71%,rgb(16_14_15/0)_86%),linear-gradient(180deg,rgb(16_14_15/.42)_0,rgb(16_14_15/0)_16%),linear-gradient(0deg,rgb(16_14_15/.5)_0,rgb(16_14_15/0)_45%)]";

function NeedAnswer({ need, answer, dark, row }: { need: string; answer: string; dark?: boolean; row?: boolean }) {
  const lbl = cn("mb-0.5 block font-cond text-sm leading-[1.3] font-medium tracking-[.02em]", dark ? "text-gray" : "text-muted");
  return (
    <>
      <p className="m-0 text-base leading-6">
        <b className={lbl}>{home.pillars.needLabel}</b>
        {rich(need)}
      </p>
      <p className={cn("m-0 text-base leading-6", !row && "mt-3", row && "max-md:mt-3")}>
        <b className={lbl}>{home.pillars.answerLabel}</b>
        {rich(answer)}
      </p>
    </>
  );
}

const panelH = "m-0 mb-4 text-[clamp(1.84rem,2.6vw,2.3rem)] min-[960px]:row-span-2 min-[960px]:mb-0";
const panelBody = "min-[960px]:col-start-2";

const PANELS: Panel[] = live(home.services.panels).map((p) => ({
  id: p.id,
  tab: rich(p.tab),
  body: (
    <>
      <h3 className={panelH}>{rich(p.title)}</h3>
      <div className={panelBody}>
        <Ticks className="mt-1 mb-[18px]" items={p.items.map((t) => rich(t))} />
        <TextLink href={p.link.href}>{rich(p.link.label)}</TextLink>
      </div>
    </>
  ),
}));

/** Cutaway drawings for the comparison cards, in the same order as home.compare.cards. */
const CUTAWAYS = [
  { img: "cs-cutaway-conventional", w: 1448, h: 1086, red: false },
  { img: "cs-cutaway-liquid-heat-bank", w: 1446, h: 1088, red: true },
];

const HL = "text-red-hl [text-shadow:0_0_14px_rgba(0,0,0,.9),0_0_32px_rgba(0,0,0,.7),0_2px_6px_rgba(0,0,0,.8)]";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section
        aria-labelledby="hero-title"
        data-hero
        className="on-dark relative isolate overflow-hidden bg-ink text-white lg:flex lg:min-h-[max(620px,calc(100svh-80px))] lg:flex-col lg:justify-center"
      >
        {/* Hero video: aerial data center campus at dusk (trial, Dec 14). Needs a license before launch. */}
        <BgVideo
          name="pps-hero-aerial"
          className="absolute inset-x-0 top-0 -z-20 h-[84px] bg-ink [mask-image:linear-gradient(180deg,#000_40%,transparent)] lg:inset-0 lg:h-auto lg:[mask-image:none]"
          videoClassName="[filter:brightness(1.06)_contrast(1.05)_saturate(1.14)] object-[50%_52%] lg:object-[62%_50%]"
          toggleClassName="bottom-5"
        />
        <div aria-hidden="true" className={cn("absolute inset-0 -z-10", HERO_SCRIM)} />
        <p className="review-only absolute top-4 left-4 z-10">
          <span className="ph-tag">Hero video: aerial data center campus at dusk (trial, Dec 14). Needs a license before launch.</span>
        </p>
        <div className="wrap pt-12 pb-16 lg:py-16">
          <Eyebrow dark className="mb-[clamp(12px,1.2vw,20px)]">
            {rich(home.hero.eyebrow)}
          </Eyebrow>
          {/* Home hero text (Bret, Dec 14, 2026). Each sentence is its own line. */}
          <h1
            id="hero-title"
            tabIndex={-1}
            className="relative m-0 text-[clamp(40px,12.4vw,56px)] leading-[0.95] text-balance uppercase sm:text-[clamp(48px,calc((100vw-64px)/11.1),102px)] lg:w-fit"
          >
            {home.hero.title.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className={i === 0 ? "block sm:whitespace-nowrap" : "block"}>{rich(line, { hlClassName: HL })}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-[clamp(20px,1.9vw,32px)] mb-0 max-w-[36rem] text-[clamp(18px,2.2vw,21px)] leading-[1.55] text-white">
            {rich(home.hero.lede)}
          </p>
          <div className="mt-[clamp(24px,2.2vw,36px)] flex flex-wrap items-center gap-x-7 gap-y-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
            <BtnLink href={home.hero.primary.href} variant="primary" size="lg">
              {rich(home.hero.primary.label)}
            </BtnLink>
            <QuoteButton
              className={cn(
                btnClass("ghost-light", "lg"),
                "max-sm:min-h-11 max-sm:self-center max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:px-1 max-sm:underline max-sm:decoration-2 max-sm:underline-offset-[6px] max-sm:hover:bg-transparent",
              )}
            >
              {rich(home.hero.secondary)}
            </QuoteButton>
          </div>
        </div>
      </section>

      {/* 1b. LIQUID HEAT BANK SPOTLIGHT. Facts from the brief only (slides 4, 10, 13). */}
      <Lhb>
        <section id="home-lhb" aria-labelledby="hlhb-title" className={cn("on-dark tex-dots-dark relative overflow-hidden bg-slate text-white", SEC)}>
          <div className="wrap">
            <div className="grid gap-8 lg:grid-cols-24 lg:items-center lg:gap-x-0">
              <div className="relative z-[2] lg:pointer-events-none lg:col-[1/18] lg:row-start-1">
                <Eyebrow dark>{rich(home.lhb.eyebrow)}</Eyebrow>
                <h2
                  id="hlhb-title"
                  className="m-0 text-[clamp(44px,11vw,64px)] leading-[0.95] text-white sm:max-lg:text-[clamp(56px,8.6vw,80px)] lg:text-[calc(min(1136px,100vw-64px)*.0836)] lg:[text-shadow:0_0_18px_rgba(17,19,24,.85),0_0_42px_rgba(17,19,24,.6),0_2px_6px_rgba(17,19,24,.8)]"
                >
                  {home.lhb.title.map((line, i) => (
                    <Fragment key={i}>
                      {i > 0 && " "}
                      <span className="lg:block lg:whitespace-nowrap">{rich(line)}</span>
                    </Fragment>
                  ))}
                </h2>
              </div>
              <figure className="relative m-0 lg:col-[12/25] lg:row-start-1">
                <Image
                  src="/img/lhb-render.webp"
                  alt={home.lhb.imageAlt}
                  width={1300}
                  height={771}
                  sizes="(min-width:1200px) 620px, (min-width:1024px) 55vw, 100vw"
                  className="relative z-[1] [filter:drop-shadow(0_24px_30px_rgba(0,0,0,.55))]"
                />
                <div aria-hidden="true" className="relative mx-[8%] -mt-[30px] h-7 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.75),rgba(0,0,0,0)_70%)]" />
                <figcaption className="m-0">
                  <span className="ph-tag absolute right-0 -bottom-2">Concept render, real photo to come</span>
                </figcaption>
              </figure>
            </div>
            <div className="mt-10 grid gap-7 sm:max-lg:grid-cols-[auto_minmax(0,1fr)] sm:max-lg:items-center lg:mt-12 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-6 xl:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.8fr)_auto]">
              <div className="rv flex items-center justify-center justify-self-start bg-red px-[26px] pt-[18px] pb-3.5 text-white lg:px-[22px] lg:pt-4 lg:pb-3 forced-colors:border-2">
                <p aria-hidden="true" className="m-0 flex items-end gap-2 font-display text-[clamp(88px,9vw,120px)] leading-[.82] lg:text-[clamp(88px,7.4vw,108px)]">
                  <span>{home.lhb.bigNumber}</span>
                  <span className="pb-[.05em] text-[.34em] leading-none">{home.lhb.bigUnit}</span>
                </p>
              </div>
              <p className="rv m-0 max-w-[24rem] text-base leading-[1.55] text-soft">
                <span className="sr-only">{home.lhb.statSr}</span>
                {rich(home.lhb.statText)}
              </p>
              <ul className="m-0 grid list-none grid-cols-3 p-0 sm:max-lg:col-span-full lg:max-xl:col-[1/3]">
                {home.lhb.stats.map(({ value: b, label }, i) => (
                  <li key={i} className={cn("flex min-w-0 flex-col gap-1.5 px-3.5 py-0.5", i === 0 ? "pl-0" : "border-l border-line-slate")}>
                    <b className="font-display text-[clamp(24px,1.9vw,28px)] leading-none font-normal tracking-[.01em] text-balance text-white">{rich(b)}</b>
                    <span className="text-[13px] leading-[1.4] text-nav">{rich(label)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-start gap-2.5 sm:max-lg:col-span-full max-sm:items-stretch">
                <QuoteButton interest="lhb" className={btnClass("primary", "md", "max-sm:w-full")}>
                  {rich(home.lhb.cta)}
                </QuoteButton>
                <Link href={home.lhb.link.href} className="link-line text-white hover:text-[#e8898a] max-sm:self-center">
                  {rich(home.lhb.link.label)}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 1c. OPERATIONAL DIFFERENCE */}
        <section id="home-compare" aria-labelledby="hcmp-title" className={cn("bg-paper", SEC)}>
          <div className="wrap">
            <SecHead eyebrow={rich(home.compare.eyebrow)} title={rich(home.compare.title)} id="hcmp-title">
              <p className="mt-3 mb-0 text-lg leading-normal">{rich(home.compare.lede)}</p>
            </SecHead>
            <div className="grid gap-5">
              {home.compare.cards.map((card, i) => ({ ...card, ...CUTAWAYS[i] })).map((c) => (
                <figure key={c.img} className="rv m-0 grid items-center gap-8 rounded-card border border-card-line bg-white p-4 md:p-5 min-[960px]:grid-cols-[1.5fr_1fr]">
                  <Image
                    src={`/assets/case-study/${c.img}.webp`}
                    width={c.w}
                    height={c.h}
                    alt={c.alt}
                    sizes="(min-width:1200px) 620px, (min-width:960px) 52vw, 100vw"
                    className="rounded-md"
                  />
                  <figcaption className="py-2 pr-4">
                    <h3 className={cn("mb-2 text-h3", c.red && "text-red")}>{rich(c.title)}</h3>
                    <p className="mb-3 font-display text-[44px] leading-none text-red">{rich(c.eq)}</p>
                    <p className="mb-5 max-w-[60ch]">{rich(c.text)}</p>
                    <NumKey items={c.key.map((k) => rich(k))} />
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-5 mb-0 max-w-[62ch] text-sm leading-[1.6] text-muted">
              {rich(home.compare.footnote)}
            </p>
          </div>
        </section>
      </Lhb>

      {/* 2. BRIEF (red band) */}
      <section id="home-brief" aria-labelledby="brief-title" className="on-dark bg-red pt-[72px] pb-[75px] text-white">
        <div className="wrap">
          <h2 id="brief-title" className="mb-7 text-center text-[clamp(2.3rem,3.4vw,2.73rem)]">
            {rich(home.brief.title)}
          </h2>
          <ul className="m-0 mb-6 grid list-none p-0 min-[860px]:grid-cols-3">
            {home.brief.items.map(({ title: h, text: p }, i) => (
              <li
                key={h}
                className={cn(
                  "rv border-t border-white/45 py-5 last:border-b min-[860px]:border-t-0 min-[860px]:border-l min-[860px]:px-7 min-[860px]:py-1 min-[860px]:last:border-b-0",
                  i === 0 && "min-[860px]:border-l-0 min-[860px]:pl-0",
                )}
              >
                <h3 className="mb-2 text-[1.581rem] text-white">{rich(h)}</h3>
                <p className="m-0 max-w-[34ch] leading-[1.55]">{rich(p)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-center">
            <BtnLink href={home.brief.button.href} variant="ghost-light">
              {rich(home.brief.button.label)}
            </BtnLink>
          </div>
        </div>
      </section>

      {/* 3. PILLARS */}
      <section id="home-pillars" aria-labelledby="pil-title" className={cn("bg-white", SEC)}>
        <div className="wrap">
          <SecHead eyebrow={rich(home.pillars.eyebrow)} title={rich(home.pillars.title)} id="pil-title" />
          <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
            <Lhb>
              <li className="rv rounded-card bg-ink p-[26px] text-white md:col-span-full md:grid md:grid-cols-3 md:items-start md:gap-x-5">
                <h3 className="mb-4 text-[1.667rem]">{rich(home.pillars.lhbCard.title)}</h3>
                <NeedAnswer dark row need={home.pillars.lhbCard.need} answer={home.pillars.lhbCard.answer} />
              </li>
            </Lhb>
            {home.pillars.cards.map(({ title: h, need: n, answer: a }) => (
              <li key={h} className="rv rounded-card border border-card-line bg-white p-[26px]">
                <h3 className="mb-4 text-[1.667rem]">{rich(h)}</h3>
                <NeedAnswer need={n} answer={a} />
              </li>
            ))}
            <li className="rv rounded-card border border-card-line bg-white p-[26px] md:col-span-full md:grid md:grid-cols-3 md:items-start md:gap-x-5">
              <h3 className="mb-4 text-[1.667rem]">{rich(home.pillars.wideCard.title)}</h3>
              <NeedAnswer row need={home.pillars.wideCard.need} answer={home.pillars.wideCard.answer} />
            </li>
          </ul>
        </div>
      </section>

      {/* 4. WHY */}
      <section id="home-why" aria-labelledby="why-title" className={cn("tex-dots-light bg-paper", SEC)}>
        <div className="wrap">
          <SecHead eyebrow={rich(home.why.eyebrow)} title={rich(home.why.title)} id="why-title" />
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {home.why.columns.map((col) => (
              <div key={col.title} className="rv">
                <h3 className="mb-2.5 text-[1.667rem]">{rich(col.title)}</h3>
                <p className="m-0">{rich(col.text)}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 mb-0">
            <TextLink href={home.why.link.href}>{rich(home.why.link.label)}</TextLink>
          </p>
        </div>
      </section>

      {/* 5. BUILT DIFFERENT */}
      <section id="home-different" aria-labelledby="diff-title" className={cn("on-dark tex-dots-dark bg-slate text-white", SEC)}>
        <div className="wrap">
          <SecHead eyebrow={rich(home.different.eyebrow)} title={rich(home.different.title)} id="diff-title" dark>
            <p className="mt-[18px] mb-0 max-w-[33rem] text-lg leading-[1.6] text-soft">{rich(home.different.lede)}</p>
          </SecHead>
          <div className="grid items-start gap-5 md:grid-cols-[1fr_1.25fr]">
            <div className="rv rounded-card border border-line-slate bg-slate p-[26px]">
              <h3 className="mb-3.5 text-[1.667rem] text-gray">{rich(home.different.them.title)}</h3>
              <CheckRows dash className="text-nav" items={home.different.them.items.map((t) => rich(t))} />
            </div>
            <div className="rv rounded-card border border-line-slate bg-slate-raised p-[26px]">
              <h3 className="mb-3.5 text-[1.667rem]">{rich(home.different.us.title)}</h3>
              <CheckRows items={home.different.us.items.map((t) => rich(t))} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. SERVICES (tabs from 768px) */}
      <section id="home-services" aria-labelledby="svc-title" className={cn("bg-white", SEC)}>
        <div className="wrap">
          <SecHead eyebrow={rich(home.services.eyebrow)} title={rich(home.services.title)} id="svc-title" />
          <ServiceTabs panels={PANELS} labelledBy="svc-title" />
          <div className="rv mt-8 grid items-center gap-4 rounded-card bg-paper px-[26px] py-6 md:grid-cols-[auto_1fr] md:gap-8">
            <h3 className="m-0 text-[1.581rem]">{rich(home.services.howYouBuy.title)}</h3>
            <ul className="m-0 grid list-none justify-start gap-3 p-0 md:grid-cols-[repeat(3,auto)] md:gap-7">
              {home.services.howYouBuy.items.map((t, i) => (
                <li key={i} className="relative pl-[22px] before:absolute before:top-[.72em] before:left-0.5 before:size-2 before:rounded-full before:bg-red before:content-['']">
                  {rich(t)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. CASE STUDY */}
      <Lhb>
        <section id="home-case" aria-labelledby="hcase-title" className="bg-white pb-[72px] lg:pb-28">
          <div className="wrap">
            <div className="rv grid items-center overflow-hidden rounded-card border border-card-line bg-paper md:grid-cols-2">
              <div>
                <Image
                  src="/assets/case-study/cs-cutaway-liquid-heat-bank.webp"
                  width={1446}
                  height={1088}
                  sizes="(min-width:1200px) 680px, (min-width:768px) 50vw, 100vw"
                  alt={home.caseStudy.imageAlt}
                  className="size-full object-cover"
                />
              </div>
              <div className="p-7 md:p-10">
                <Eyebrow>{rich(home.caseStudy.eyebrow)}</Eyebrow>
                <h2 id="hcase-title" className="mb-3.5 text-[clamp(36.8px,4vw,46px)]">
                  {rich(home.caseStudy.title)}
                </h2>
                <p className="mb-[22px]">{rich(home.caseStudy.text)}</p>
                <BtnLink href={home.caseStudy.button.href}>{rich(home.caseStudy.button.label)}</BtnLink>
              </div>
            </div>
          </div>
        </section>
      </Lhb>

      {/* 8. OVERWATCH */}
      <section id="home-overwatch" aria-labelledby="ow-title" className={cn("bg-paper", SEC)}>
        <div className="wrap">
          <SecHead eyebrow={rich(home.overwatch.eyebrow)} title={rich(home.overwatch.title)} id="ow-title" />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rv rounded-card border border-card-line bg-white p-[26px]">
              <p className="mb-3 font-display text-[29.44px] leading-none tracking-[.01em]">
                <span className="sr-only">{home.overwatch.bravoZulu.name}</span>
                <span aria-hidden="true">
                  B<small className="text-[.72em]">RAVO</small> Z<small className="text-[.72em]">ULU</small> C<small className="text-[.72em]">X</small>
                </span>
                <span className="ph-tag ml-2">White logo and URL needed</span>
              </p>
              <p className="m-0">{rich(home.overwatch.bravoZulu.text)}</p>
            </div>
            <div className="rv rounded-card border border-card-line bg-white p-[26px]">
              <p className="mb-3 font-display text-[29.44px] leading-none tracking-[.01em]">
                {rich(home.overwatch.reactionForce.name)}<span className="ph-tag ml-2">White logo and URL needed</span>
              </p>
              <p className="m-0">
                {rich(home.overwatch.reactionForce.text)}
                <span className="ph-tag ml-2">Link &quot;construction management&quot; once the URL is known</span>
              </p>
            </div>
          </div>
          <p className="mt-6 mb-0">
            {home.overwatch.parent.before}{" "}
            <a href={home.overwatch.parent.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-bold underline underline-offset-2 hover:text-red">
              <span className="whitespace-nowrap">
                {home.overwatch.parent.link}
                <ExtIcon className="ml-2 inline-block size-[15px]" />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span className="ph-tag ml-2">Overwatch white logo needed</span>
          </p>
        </div>
      </section>

      {/* 9. CLOSE */}
      <CloseBand id="contact-home" title={rich(home.close.title)} sub={rich(home.close.sub)} />
    </>
  );
}
