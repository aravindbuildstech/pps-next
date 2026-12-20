import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { company, footer } from "@/content/shared";
import { live, rich } from "@/components/Rich";
import { ExtIcon, btnClass } from "@/components/ui";

const colHead = "mb-2.5 font-cond text-sm leading-[0.98] font-semibold tracking-[.02em] text-gray";
const footLink = "inline-flex min-h-11 items-center no-underline hover:underline hover:underline-offset-4";

export function SiteFooter() {
  const services = live(footer.services);
  const companyLinks = live(footer.company);
  return (
    <footer id="site-footer" className="on-dark bg-near-black pt-14 pb-7 text-[15px] leading-6 text-white">
      <div className="wrap">
        <div id="careers" className="mb-9 grid items-center gap-4 border-b border-line-dk pb-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="mb-1 text-h3 tracking-[.01em]">{footer.careers.title}</h2>
            <p className="m-0 text-soft">{rich(footer.careers.text)}</p>
          </div>
          <div>
            {/* URL TBD: placeholder link until Overwatch confirms the careers page. */}
            <a className={btnClass("ghost-light")} href={footer.careers.href} data-placeholder-link>
              {footer.careers.button}
              <ExtIcon className="-ml-0.5" />
            </a>
            <span className="ph-tag ml-2">URL TBD</span>
          </div>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image className="mb-4" src="/img/pps-logo.svg" alt={company.name} width={164} height={32} />
            <address className="leading-[1.7] text-soft not-italic">
              {company.address.map((line) => (
                <Fragment key={line}>
                  {line}
                  <br />
                </Fragment>
              ))}
              <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </address>
          </div>
          <div>
            <h2 className={colHead}>{footer.servicesTitle}</h2>
            <ul className="m-0 list-none p-0">
              {services.map((l) => (
                <li key={l.href}>
                  <Link className={footLink} href={l.href}>
                    {rich(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={colHead}>{footer.companyTitle}</h2>
            <ul className="m-0 list-none p-0">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link className={footLink} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={colHead}>{footer.overwatchTitle}</h2>
            <span className="ph-tag">Overwatch logo placeholder</span>
            <ul className="m-0 list-none p-0">
              {footer.overwatch.map((l) => (
                <li key={l.href}>
                  <Link className={footLink} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-line-dk pt-[18px] text-[13px] leading-[1.6] text-gray">
          <span className="inline-flex min-h-11 items-center">{footer.copyright}</span>
          <span className="inline-flex min-h-11 items-center gap-1">
            <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white" href={footer.privacy.href} target="_blank" rel="noopener">
              {footer.privacy.label}
              <ExtIcon className="ml-2 size-3" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span aria-hidden="true">|</span>
            <Link className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white" href="/accessibility">
              {footer.accessibility}
            </Link>
            <span className="review-only">
              {" | "}
              <a href="#terms" data-placeholder-link>
                Terms
              </a>{" "}
              <span className="ph-tag">Terms page TBD</span>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
