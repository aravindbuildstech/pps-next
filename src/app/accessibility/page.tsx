import type { Metadata } from "next";
import Link from "next/link";
import { CloseBand } from "@/components/sections";
import { PageHero } from "@/components/interior";
import { btnClass } from "@/components/ui";
import { LEVEL_A, LEVEL_AA, type Row } from "@/lib/a11y-report";
import { SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility" };

/* Layout and wording follow the shared overwatch-ui accessibility template; the results are PPS's own (Dec 16, 2026). */

const h3 = "mt-11 mb-3.5 text-[clamp(1.5rem,1.2rem+1vw,2rem)]";
const p = "max-w-[42rem] text-muted";
const list = "mt-4 mb-0 max-w-[42rem] list-disc pl-[1.4em] text-muted [&>li]:mb-2";
const mail = (
  <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-ink underline underline-offset-2 hover:text-red">
    {SITE_EMAIL}
  </a>
);

function Table({ id, title, rows }: { id: string; title: string; rows: Row[] }) {
  return (
    <>
      <h3 id={id} className={h3}>
        {title}
      </h3>
      <div role="region" aria-labelledby={id} tabIndex={0} className="overflow-x-auto rounded-card border border-card-line bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-base leading-normal">
          <thead>
            <tr>
              {["Criterion", "Conformance", "Remarks"].map((t) => (
                <th key={t} scope="col" className="bg-paper px-4 py-3.5 align-top font-cond text-sm font-semibold tracking-[.06em] text-ink uppercase">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([n, name, st, rem]) => {
              const open = !["Supports", "Not applicable"].includes(st);
              return (
                <tr key={n} className="border-t border-card-line">
                  <th scope="row" className="w-[38%] px-4 py-3.5 align-top font-normal">
                    <b>{n}</b> {name}
                  </th>
                  <td className="px-4 py-3.5 align-top">
                    <span
                      className={
                        open
                          ? "inline-block rounded-field border border-muted bg-paper px-2 py-0.5 font-semibold whitespace-nowrap forced-colors:border-[CanvasText]"
                          : "font-bold whitespace-nowrap"
                      }
                    >
                      {st}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top text-muted">{rem}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        id="a11y-title"
        className="pb-14"
        crumbs={[{ label: "Home", href: "/" }, { label: "Accessibility" }]}
        eyebrow="Accessibility"
        title="Accessibility at Patriot Power Services"
        gridClassName="items-start"
        lede={
          <span className="block max-w-[706px]">
            We want everyone to be able to learn about our load testing services and reach our team. Our goal is to meet the Web Content Accessibility
            Guidelines (WCAG) 2.2 at level AA.
          </span>
        }
      />

      <section aria-labelledby="a11y-statement" className="bg-white py-14 sm:py-20">
        <div className="wrap">
          <h2 id="a11y-statement" className="mb-[.35em]">
            What we&apos;ve checked so far
          </h2>
          <p className={p}>On every page of this site, at desktop and phone widths:</p>
          <ul className={list}>
            <li>An automated check of the WCAG 2.2 A and AA rules finds no issues on any page.</li>
            <li>Everything we tested works with a keyboard and shows a visible focus ring.</li>
            <li>A Pause control stops the background videos. Your device’s reduced motion setting keeps them paused.</li>
            <li>Pages fit phone screens down to 320 pixels wide without sideways scrolling.</li>
            <li>A “Skip to main content” link comes first.</li>
          </ul>
          <h3 className={h3}>Known gaps</h3>
          <ul className={list}>
            <li>The site has not been tested with screen readers (NVDA, JAWS, VoiceOver) yet.</li>
            <li>
              Automated checks cannot judge text over the background videos. On the Home page at desktop width, the red words in the headline measure 2.6:1 at
              the median against the video frame behind them, below the 3:1 rule for large text where they cross the lit building. On phones they measure 3.3:1.
            </li>
            <li>The contact form and the quote form have not been reviewed by hand.</li>
          </ul>
          <h3 className={h3}>Tell us about a problem</h3>
          <p className={p}>
            If something on the site doesn&apos;t work for you, contact us at {mail}. Tell us the page and what happened.
          </p>
        </div>
      </section>

      <section aria-labelledby="a11y-report" className="tex-dots-light bg-paper py-14 sm:py-20">
        <div className="wrap">
          <h2 id="a11y-report" className="mb-[.35em]">
            Conformance report
          </h2>
          <p className={p}>VPAT® 2.5, WCAG 2.2 edition.</p>
          <p className="mt-6 mb-0 max-w-[42rem] rounded-card border border-card-line bg-white px-6 py-5">
            <strong className="font-cond font-semibold tracking-[.04em] uppercase">Draft.</strong> This report is not final. It has not been signed off, and
            most criteria have not been fully reviewed. Do not rely on it for procurement yet.
          </p>
          <dl className="mt-8 mb-0 grid max-w-[52rem] gap-x-8 gap-y-3.5 sm:grid-cols-[max-content_minmax(0,1fr)] [&_dd]:m-0 [&_dd]:mb-2 [&_dd]:text-muted sm:[&_dd]:mb-0 [&_dt]:font-cond [&_dt]:text-sm [&_dt]:font-semibold [&_dt]:tracking-[.06em] [&_dt]:text-ink [&_dt]:uppercase [&>div]:contents">
            <div>
              <dt>Product</dt>
              <dd>Patriot Power Services website (preview)</dd>
            </div>
            <div>
              <dt>Version</dt>
              <dd>Preview, as of December 16, 2026</dd>
            </div>
            <div>
              <dt>Report date</dt>
              <dd>December 16, 2026 (draft)</dd>
            </div>
            <div>
              <dt>Vendor</dt>
              <dd>Patriot Power Services</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{mail}</dd>
            </div>
            <div>
              <dt>Evaluation methods</dt>
              <dd>
                Automated checks with axe 4.14 (WCAG 2.2 A and AA rules) on every page at 1440 and 390 pixels wide. Reflow checks at 320 pixels. Keyboard checks
                through every page with reduced motion on. Text contrast over video measured from screenshots. All in Chromium. No screen reader testing yet.
              </dd>
            </div>
            <div>
              <dt>Standards</dt>
              <dd>WCAG 2.2 levels A and AA. Revised Section 508 and EN 301 549 tables are not included yet.</dd>
            </div>
            <div className="review-only">
              <dt>Reviewer</dt>
              <dd>
                <span className="ph-tag">Reviewer name: to be confirmed</span>
              </dd>
            </div>
          </dl>
          <h3 className={h3}>Terms used</h3>
          <dl className="m-0 max-w-[52rem] [&_dd]:inline [&_dd]:m-0 [&_dd]:text-muted [&_dt]:inline [&_dt]:font-bold [&>div]:mb-2.5">
            {[
              ["Supports:", "Checked across the site and meets the criterion."],
              ["Partially supports:", "Some parts do not meet the criterion. The note says which."],
              ["Spot-checked:", "Draft only. Passed on the pages checked so far. The rest of the site has not been reviewed yet."],
              ["Not evaluated:", "Draft only. Not reviewed yet."],
              ["Not applicable:", "The site has no content this criterion covers."],
            ].map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt> <dd>{d}</dd>
              </div>
            ))}
          </dl>
          <Table id="a11y-level-a" title="WCAG 2.2 Level A" rows={LEVEL_A} />
          <Table id="a11y-level-aa" title="WCAG 2.2 Level AA" rows={LEVEL_AA} />
          <p className="mt-5 mb-0 max-w-[42rem] text-[15px] text-muted">
            4.1.1 Parsing is not listed because it was removed in WCAG 2.2. Level AAA criteria are not part of this report.
          </p>
        </div>
      </section>

      <CloseBand id="sharedPrompt" center={false} eyebrow="Talk to us" title="Ready to test before power?" sub="Tell us about your project. We'll get it to the right person.">
        <Link href="/contact" className={btnClass("light", "md", "min-w-[220px] max-sm:w-full")}>
          Talk to us
        </Link>
      </CloseBand>
    </>
  );
}
