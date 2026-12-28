import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceBreadcrumb,
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("content-marketing")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

export default function ContentMarketingPage() {
  return (
    <>
      {/* Magazine Feature Masthead */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <ServiceBreadcrumb title={service.title} />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#12302A]">
                {service.headline}
              </h1>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#12302A]/18 pt-8 lg:grid-cols-12 lg:items-center">
            <p className="text-lg leading-relaxed text-[#12302A]/85 lg:col-span-8">
              {service.lead}
            </p>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 01 & 02 Magazine Essay Column Spread */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="border-t-2 border-[#12302A] pt-5 lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  Editorial Notes
                </p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-[#12302A]">Best fit</dt>
                    <dd className="mt-0.5 text-[#12302A]/82">
                      {service.fitSummary}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#12302A]">
                      Regional tone
                    </dt>
                    <dd className="mt-0.5 text-[#12302A]/82">
                      {service.marketNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#12302A]">Workflow</dt>
                    <dd className="mt-0.5 text-[#12302A]/82">
                      {service.cadenceNote}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  01 / Who it is for
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Businesses where buyers read carefully before deciding.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#12302A]/88">
                  {service.whoItIsFor.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#12302A]/18 pt-12">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  02 / The problem
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Why generic blog quotas fail to persuade anyone.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#12302A]/88">
                  {service.theProblem.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Horizontal Production Strip */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
              03 / What we do
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#F4F0E8]">
              An editorial workflow built around real buyer doubts.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#F4F0E8]/20 pt-8 md:grid-cols-2 lg:grid-cols-4">
            {service.whatWeDo.map((stage, idx) => (
              <div key={stage.heading} className="border-l border-[#F4F0E8]/20 pl-5">
                <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  Stage 0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#F4F0E8]">
                  {stage.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F4F0E8]/82">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 What you receive & 05 How we measure it */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                04 / What you receive
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Published assets and reusable briefs.
              </h2>
              <dl className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                {service.whatYouReceive.map((item) => (
                  <div key={item.item} className="py-4">
                    <dt className="font-semibold text-[#12302A]">{item.item}</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-[#12302A]/85">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-[#12302A]/18 pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                05 / How we measure it
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Measured by reader movement, not word count.
              </h2>
              <dl className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                {service.howWeMeasureIt.map((metric) => (
                  <div key={metric.metric} className="py-4">
                    <dt className="font-serif text-lg font-medium text-[#12302A]">
                      {metric.metric}
                    </dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-[#12302A]/85">
                      {metric.purpose}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqBlock faqs={service.faqs} sectionNumber="06" layout="split" />
      <ServiceQuoteFooter currentSlug={service.slug} />
    </>
  );
}
