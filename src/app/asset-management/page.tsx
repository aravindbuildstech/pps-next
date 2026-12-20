import type { Metadata } from "next";
import Link from "next/link";
import { CloseBand } from "@/components/sections";
import { HeroPhoto, ISecHead, LineIcon, PageHero, RelatedNav, Sec, cardClass } from "@/components/interior";
import { BtnLink, TextLink, Verify } from "@/components/ui";
import { relatedItems, rich } from "@/components/Rich";
import { assetManagement as page } from "@/content/asset-management";
import { related } from "@/content/shared";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: page.meta.title };

const HOW = page.how;

/** Loop drawing: units travel between your site and our warehouse. Numbers repeat the step numbers. */
function Loop() {
  const s = {
    ground: { stroke: "rgba(255,255,255,.18)", strokeWidth: 2, fill: "none" },
    shell: { fill: "#2c313a", stroke: "#b3b0b0", strokeWidth: 2 },
    rack: { fill: "#2E2E2E", stroke: "#b3b0b0", strokeWidth: 2 },
    slot: { fill: "none", stroke: "rgba(179,176,176,.5)", strokeWidth: 2 },
    caseP: { fill: "none", stroke: "#CFCCCC", strokeWidth: 20 },
    pipe: { fill: "none", stroke: "#4A4A4A", strokeWidth: 12 },
    arrow: { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const },
    mk: { fill: "#ab2526", stroke: "#CFCCCC", strokeWidth: 3 },
    mkText: { fill: "#fff", fontFamily: "var(--font-oswald)", fontWeight: 700, fontSize: 16, textAnchor: "middle" as const },
    txt: { fill: "#b3b0b0", fontFamily: "var(--font-oswald)", fontWeight: 600, fontSize: 15, letterSpacing: ".02em", textAnchor: "middle" as const },
  };
  const loopH = "M300 150H940A40 40 0 0 1 940 230H300A40 40 0 0 1 300 150Z";
  const loopV = "M150 186V374A30 30 0 0 0 210 374V186A30 30 0 0 0 150 186Z";
  const mk = (x: number, y: number, n: number, r = 17) => (
    <g key={n}>
      <circle cx={x} cy={y} r={r} style={s.mk} />
      <text x={x} y={y + 5.5} style={s.mkText}>
        {n}
      </text>
    </g>
  );
  return (
    <div className="rv mt-11 @container">
      <div aria-hidden="true" className="relative mb-2.5 hidden justify-between font-cond text-sm font-semibold tracking-[.02em] text-gray min-[600px]:flex min-[900px]:m-0 min-[900px]:h-0">
        <span className="ml-[2.143cqw] min-[900px]:absolute min-[900px]:bottom-[calc(-1*(2.679cqw-10px))] min-[900px]:left-0">{HOW.yourSite}</span>
        <span className="mr-[1.786cqw] min-[900px]:absolute min-[900px]:bottom-[calc(-1*(1.786cqw-10px))] min-[900px]:left-[71.071cqw] min-[900px]:m-0">
          {HOW.warehouse}
        </span>
      </div>
      <svg className="hidden h-auto w-full overflow-visible min-[600px]:block" viewBox="0 80 1120 262" aria-hidden="true" focusable="false">
        <path style={s.ground} d="M0 331H1120" />
        <g>
          <rect x="24" y="132" width="232" height="182" rx="4" style={s.shell} />
          <path d="M24 132l20-22h192l20 22" style={{ ...s.shell, fill: "none" }} />
          {[48, 100, 152].map((x) => (
            <rect key={x} x={x} y="160" width="40" height="130" rx="2" style={s.rack} />
          ))}
          <rect x="204" y="160" width="28" height="130" rx="2" style={s.rack} />
          <path style={s.slot} d="M56 178h24M56 194h24M56 210h24M56 226h24M108 178h24M108 194h24M108 210h24M108 226h24M160 178h24M160 194h24M160 210h24M160 226h24M210 178h16M210 194h16M210 210h16" />
        </g>
        <g>
          <path d="M796 314V150L948 100L1100 150V314Z" style={s.shell} />
          {[822, 910, 998].map((x) => (
            <rect key={x} x={x} y="196" width="76" height="118" rx="2" style={s.rack} />
          ))}
          <path style={s.slot} d="M830 214h60M830 230h60M830 246h60M918 214h60M918 230h60M918 246h60M1006 214h60M1006 230h60M1006 246h60" />
        </g>
        <path d={loopH} style={s.caseP} />
        <path d={loopH} style={s.pipe} />
        <path d="M634 142l12 8-12 8M606 222l-12 8 12 8" style={s.arrow} />
        {mk(430, 150, 1)}
        {mk(980, 190, 2)}
        {mk(810, 230, 3)}
        {mk(260, 190, 4)}
      </svg>
      <svg className="mx-auto block h-auto w-full max-w-[400px] min-[600px]:hidden" viewBox="0 0 360 560" aria-hidden="true" focusable="false">
        <text x="180" y="18" style={s.txt}>
          {HOW.yourSite}
        </text>
        <rect x="70" y="40" width="220" height="104" rx="4" style={s.shell} />
        {[92, 144, 196].map((x) => (
          <rect key={x} x={x} y="58" width="40" height="70" rx="2" style={s.rack} />
        ))}
        <rect x="248" y="58" width="24" height="70" rx="2" style={s.rack} />
        <path d={loopV} style={s.caseP} />
        <path d={loopV} style={s.pipe} />
        <path d="M142 276l8 12 8-12M202 290l8-12 8 12" style={s.arrow} />
        <path d="M60 530V436L180 400L300 436V530Z" style={s.shell} />
        {[84, 152, 220].map((x) => (
          <rect key={x} x={x} y="466" width="56" height="64" rx="2" style={s.rack} />
        ))}
        {mk(150, 226, 1, 15)}
        {mk(180, 404, 2, 15)}
        {mk(210, 330, 3, 15)}
        {mk(180, 156, 4, 15)}
        <text x="180" y="554" style={s.txt}>
          {HOW.warehouse}
        </text>
      </svg>
      <ol className="mt-9 grid list-none gap-7 p-0 min-[700px]:grid-cols-2 min-[700px]:gap-x-10 min-[1100px]:grid-cols-4">
        {HOW.steps.map((st, i) => (
          <li key={st.title}>
            <h3 className="mb-2 flex items-center gap-2.5 text-[1.495rem] text-white">
              <span aria-hidden="true" className="grid size-7 flex-none place-items-center rounded-full bg-red font-cond text-sm leading-none font-bold text-white">
                {i + 1}
              </span>
              {rich(st.title)}
            </h3>
            <p className="m-0 max-w-[36ch] text-[15px] leading-normal text-soft">{rich(st.text)}</p>
            <p className="mt-3.5 mb-0 max-w-[36ch] border-t border-line-slate pt-3 text-[15px] leading-normal font-semibold text-white">
              <b className="mb-0.5 block font-cond text-[13px] font-semibold tracking-[.02em] text-gray">{HOW.youGetLabel}</b>
              {rich(st.youGet)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AssetManagementPage() {
  return (
    <>
      <PageHero
        id="a-hero-title"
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
        gridClassName="lg:grid-cols-[minmax(0,594px)]"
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
      />

      <Sec id="for" labelledBy="for-title">
        <ISecHead center eyebrow={rich(page.fits.eyebrow)} title={rich(page.fits.title)} id="for-title" className="rv">
          <p>{rich(page.fits.lede)}</p>
        </ISecHead>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {page.fits.items.map((f) => (
            <li key={f.title} className={cn(cardClass(), "rv p-6")}>
              <LineIcon name={f.icon} className="mb-4" />
              <h3 className="mb-2 text-h3">{rich(f.title)}</h3>
              <p className="m-0 text-[15px] leading-6 text-muted">{rich(f.text)}</p>
            </li>
          ))}
        </ul>
        <p className="rv mt-5 mb-0 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] leading-6 text-muted">
          {page.fits.rentInstead.before}{" "}
          <Link href={page.fits.rentInstead.href} className="inline-flex min-h-6 items-center font-bold text-ink underline underline-offset-2 hover:text-red">
            {rich(page.fits.rentInstead.link)}
          </Link>
        </p>
      </Sec>

      <Sec id="handle" labelledBy="handle-title" tone="b">
        <ISecHead center eyebrow={rich(page.handle.eyebrow)} title={rich(page.handle.title)} id="handle-title" className="rv">
          <p>{rich(page.handle.lede)}</p>
        </ISecHead>
        <ul className="rv m-0 grid list-none gap-px border border-ink/22 bg-ink/22 p-0 md:grid-cols-2">
          {page.handle.items.map(({ title: h, text: p, note: eg }, i) => (
            <li key={i} className="bg-white px-8 py-7">
              <h3 className="mb-2 text-h3">{rich(h)}</h3>
              <p className="mb-2.5 text-[15px] leading-6 text-muted">{rich(p)}</p>
              <p className="mt-1 mb-0 font-cond text-sm leading-[1.6] font-semibold tracking-[.02em]">{rich(eg)}</p>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec id="a-how" labelledBy="a-how-title" tone="dark">
        <ISecHead dark eyebrow={rich(HOW.eyebrow)} title={rich(HOW.title)} id="a-how-title" className="rv mb-0">
          <p className="review-only">
            <span className="ph-tag">Draft steps. Confirm the intake and reporting process with PPS.</span>
            <Verify />
          </p>
        </ISecHead>
        <Loop />
      </Sec>

      <Sec id="warehouse" labelledBy="wh-title" tone="b">
        <ISecHead eyebrow={rich(page.warehouse.eyebrow)} title={rich(page.warehouse.title)} id="wh-title" className="rv" />
        <div className="rv grid items-center gap-10 rounded-card border border-card-line bg-paper px-6 py-8 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-14 md:py-12">
          <div>
            <p className="m-0 text-[clamp(1.125rem,1.6vw,1.3125rem)] leading-[1.55]">{rich(page.warehouse.text)}</p>
            <TextLink href={page.warehouse.link.href} className="mt-[22px]">
              {rich(page.warehouse.link.label)}
            </TextLink>
          </div>
          <ul aria-label={page.warehouse.factsLabel} className="m-0 grid list-none grid-cols-[auto_1fr] gap-x-7 p-0">
            {page.warehouse.facts.map(({ value: n, label: l }, i) => (
              <li key={i} className={cn("col-span-full grid grid-cols-subgrid items-center py-[18px] first:pt-0 last:pb-0", i > 0 && "border-t border-card-line")}>
                <span className="font-display text-5xl leading-none text-red">{rich(n)}</span>
                <span className="text-base leading-[1.45]">{rich(l)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <RelatedNav
          tone="a"
          items={relatedItems([related.equipment, related.rentals, related.lhb])}
        />

      <CloseBand
        id="a-contact"
        eyebrow={rich(page.close.eyebrow)}
        title={rich(page.close.title)}
        sub={rich(page.close.sub)}

        interest="asset_management"
      />
    </>
  );
}
