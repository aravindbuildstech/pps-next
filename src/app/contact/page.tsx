import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/interior";
import { QuoteButton } from "@/components/quote";
import { ExtIcon } from "@/components/ui";
import { rich } from "@/components/Rich";
import { contact } from "@/content/contact";
import { company } from "@/content/shared";
import { cn } from "@/lib/cn";
import { Fragment } from "react";

export const metadata: Metadata = { title: contact.meta.title };

const h3 = "mt-[22px] mb-1.5 font-cond text-2xl leading-[0.98] font-semibold tracking-[.02em]";

export default function ContactPage() {
  return (
    <>
      <PageHero
        id="c-title"
        crumbs={[{ label: "Home", href: "/" }, { label: rich(contact.hero.breadcrumb) }]}
        eyebrow={rich(contact.hero.eyebrow)}
        title={rich(contact.hero.title)}
        lede={<span className="block max-w-[580px]">{rich(contact.hero.lede)}</span>}
        gridClassName="items-start"
        media={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/contact/contact-hero-1920.webp"
              srcSet="/assets/contact/contact-hero-1000.webp 1000w, /assets/contact/contact-hero-1920.webp 1920w"
              sizes="(max-width: 1023px) 160vw, 100vw"
              width={1920}
              height={693}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 -z-20 size-full bg-near-black object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(180deg,rgb(17_17_17/.5)_0,rgb(17_17_17/0)_26%),linear-gradient(0deg,rgb(17_17_17/.55)_0,rgb(17_17_17/0)_30%),linear-gradient(90deg,rgb(17_17_17/.84)_0,rgb(17_17_17/.84)_58%,rgb(17_17_17/.25)_86%,rgb(17_17_17/.25)_100%)]"
            />
          </>
        }
      />

      <section aria-labelledby="c-form-title" className="tex-dots-light bg-paper py-14 sm:py-20">
        <div className="wrap grid items-start gap-11 lg:grid-cols-[1.75fr_1fr]">
          <div id="formCard" className="rounded-card border border-card-line bg-white p-5 sm:p-9">
            <h2 id="c-form-title" className="m-0 text-[2.415rem]">
              {rich(contact.form.title)}
            </h2>
            <ol aria-label={contact.form.stepsLabel} className="mt-2.5 mb-[22px] flex list-none flex-wrap gap-x-[18px] gap-y-1.5 p-0 text-sm leading-[1.6] text-muted">
              {contact.form.steps.map((t, i) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="inline-grid size-5 place-items-center rounded-full border border-muted text-xs font-bold">
                    {i + 1}
                  </span>
                  {rich(t)}
                </li>
              ))}
            </ol>
            <ContactForm />
          </div>

          <aside aria-labelledby="c-side-title" className="pt-1.5">
            <h2 id="c-side-title" className="mb-1 text-[2.012rem]">
              {rich(contact.side.title)}
            </h2>
            <h3 className={h3}>{rich(contact.side.emailTitle)}</h3>
            <p className="m-0 leading-[1.55]">
              <a href={`mailto:${company.email}`} className="font-bold underline underline-offset-2 hover:text-red">
                {company.email}
              </a>
            </p>
            <h3 className={h3}>{rich(contact.side.officeTitle)}</h3>
            <address className="leading-[1.55] not-italic">
              {company.name}
              {company.address.map((line) => (
                <Fragment key={line}>
                  <br />
                  {line}
                </Fragment>
              ))}
            </address>
            <p className="review-only mt-2">
              <span className="ph-tag">Phone number TBD: none on the current site. Add it here and in the footer once PPS confirms it.</span>
            </p>
            <h3 className={h3}>{rich(contact.side.quickTitle)}</h3>
            <p className="m-0 leading-[1.55]">
              {contact.side.quickBefore}{" "}
              <QuoteButton className="cursor-pointer border-0 border-b border-ink bg-transparent p-0 font-cond font-semibold tracking-[.02em] text-ink hover:text-red">
                {contact.side.quickLink}
              </QuoteButton>
              .
            </p>
            <div className="mt-7 border-t border-line-lt pt-[22px]">
              <h3 className={cn(h3, "mt-0")}>{rich(contact.side.jobsTitle)}</h3>
              <p className="mb-2 leading-[1.55]">{rich(contact.side.jobsText)}</p>
              <a className="link-line gap-2 hover:text-red" href={contact.side.jobsLink.href} data-placeholder-link target="_blank" rel="noopener">
                {contact.side.jobsLink.label}

                <ExtIcon className="size-[15px]" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span className="ph-tag ml-2">URL TBD</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
