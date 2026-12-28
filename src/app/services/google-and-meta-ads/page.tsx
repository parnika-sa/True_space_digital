import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceBreadcrumb,
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("google-and-meta-ads")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

export default function GoogleAndMetaAdsPage() {
  return (
    <>
      {/* Editorial Masthead */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <ServiceBreadcrumb title={service.title} />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                {service.headline}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#12302A]/85">
            {service.lead}
          </p>

          {/* Dual-Channel Architectural Contrast */}
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#12302A]/20 pt-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                Google Search &amp; Shopping
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#12302A]">
                Captures people actively searching now.
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#12302A]/85">
                Strict match-type separation, negative keyword pruning, clear
                commercial ad copy, and clean landing page matching so high-intent
                searches do not bleed into informational noise.
              </p>
            </div>
            <div className="border-t border-[#12302A]/16 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                Meta Ads (Instagram &amp; Facebook)
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#12302A]">
                Introduces offers and follows up thoughtfully.
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#12302A]/85">
                Creative testing built around clear hooks, buyer objections, and
                clean retargeting—without bloating budgets across unchecked
                placements or hollow clickbait.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Who it is for & 02 The problem */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                01 / Who it is for
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Businesses ready for accountable customer acquisition.
              </h2>
              <ul className="mt-6 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
                {service.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-base leading-relaxed text-[#12302A]/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                02 / The problem
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Platform defaults reward spending, not efficiency.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#12302A]/85">
                {service.theProblem.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Spend Transparency Band */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                Direct Billing Standard
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#F4F0E8]">
                Zero markup on media spend.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#F4F0E8]/85 lg:col-span-8">
              Your company card or billing profile pays Google and Meta directly
              inside ad accounts you own. Our fee covers strategy, buildout,
              creative briefing, tracking hygiene, and weekly optimization—never
              hidden margin added to clicks.
            </p>
          </div>
        </div>
      </section>

      {/* 03 What we do & 04 What you receive */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                03 / What we do
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Structured build, tight exclusions, steady refinement.
              </h2>
              <ol className="mt-8 space-y-6 border-t border-[#12302A]/18 pt-6">
                {service.whatWeDo.map((step, idx) => (
                  <li key={step.heading} className="flex gap-4">
                    <span className="tabular-index mt-1 text-xs font-semibold text-[#E4572E]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#12302A]">
                        {step.heading}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#12302A]/85">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[#12302A]/18 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                04 / What you receive
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Deliverables &amp; cadence.
              </h2>
              <dl className="mt-6 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
                {service.whatYouReceive.map((deliv) => (
                  <div key={deliv.item} className="py-4">
                    <dt className="font-semibold text-[#12302A]">{deliv.item}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#12302A]/85">
                      {deliv.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 05 How we measure it */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
              05 / How we measure it
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
              Measured against qualified demand, not cheap clicks.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#12302A]/18 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.howWeMeasureIt.map((item, idx) => (
              <div key={item.metric}>
                <span className="tabular-index text-xs font-semibold text-[#E4572E]">
                  Signal 0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#12302A]">
                  {item.metric}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#12302A]/82">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFaqBlock faqs={service.faqs} sectionNumber="06" layout="list" />
      <ServiceQuoteFooter currentSlug={service.slug} />
    </>
  );
}
