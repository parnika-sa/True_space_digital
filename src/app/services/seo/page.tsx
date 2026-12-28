import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceBreadcrumb,
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("seo")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

export default function SeoServicePage() {
  return (
    <>
      {/* Dossier Header */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <ServiceBreadcrumb title={service.title} />

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                {service.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#12302A]/85">
                {service.lead}
              </p>
            </div>

            <div className="border-t-2 border-[#12302A] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:border-[#12302A]/20 lg:pl-8">
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                    Typical fit
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#12302A]">
                    {service.fitSummary}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                    Regional scope
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#12302A]">
                    {service.marketNote}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                    Cadence
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#12302A]">
                    {service.cadenceNote}
                  </dd>
                </div>
              </dl>
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dossier Chapters + Sticky Right Rail */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-16 lg:col-span-8">
              {/* 01 Who it is for */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  01 / Who it is for
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Businesses building durable inbound search demand.
                </h2>
                <ul className="mt-6 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
                  {service.whoItIsFor.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-4 py-4 text-base leading-relaxed text-[#12302A]/88"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#E4572E]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02 The problem */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  02 / The problem
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Why most SEO activity stays invisible to actual buyers.
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#12302A]/88">
                  {service.theProblem.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* 03 What we do */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  03 / What we do
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Four layers of search execution.
                </h2>
                <ol className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                  {service.whatWeDo.map((step, idx) => (
                    <li
                      key={step.heading}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-5">
                        <span className="tabular-index text-xs font-semibold text-[#E4572E]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-serif text-xl font-medium text-[#12302A]">
                          {step.heading}
                        </h3>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#12302A]/85 sm:col-span-7">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 04 What you receive */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  04 / What you receive
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Clear deliverables you review and keep.
                </h2>
                <dl className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                  {service.whatYouReceive.map((deliverable) => (
                    <div
                      key={deliverable.item}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <dt className="font-semibold text-[#12302A] sm:col-span-4">
                        {deliverable.item}
                      </dt>
                      <dd className="text-[15px] leading-relaxed text-[#12302A]/85 sm:col-span-8">
                        {deliverable.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* 05 How we measure it */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  05 / How we measure it
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                  Signals that reflect real search traction.
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#12302A]/18 pt-6 sm:grid-cols-2">
                  {service.howWeMeasureIt.map((item) => (
                    <div
                      key={item.metric}
                      className="border-l-2 border-[#12302A]/25 pl-4"
                    >
                      <h3 className="font-serif text-lg font-medium text-[#12302A]">
                        {item.metric}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#12302A]/82">
                        {item.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Dossier Sidebar */}
            <aside className="lg:col-span-4">
              <div
                data-surface="dark"
                className="bg-[#12302A] p-7 text-[#F4F0E8] lg:sticky lg:top-24"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  90-Day Bearing
                </p>
                <h2 className="mt-3 font-serif text-2xl font-medium text-[#F4F0E8]">
                  How SEO unfolds in order.
                </h2>

                <dl className="mt-6 divide-y divide-[#F4F0E8]/20 border-y border-[#F4F0E8]/20 text-sm">
                  <div className="py-4">
                    <dt className="font-semibold text-[#F4F0E8]">Month 01</dt>
                    <dd className="mt-1 text-[#F4F0E8]/80">
                      Crawl cleanup, Search Console verification, keyword map,
                      and priority fixes on core money pages.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-semibold text-[#F4F0E8]">Month 02</dt>
                    <dd className="mt-1 text-[#F4F0E8]/80">
                      Restructured service or category copy, internal linking
                      discipline, and first intent-led guides.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-semibold text-[#F4F0E8]">
                      Month 03 &amp; Beyond
                    </dt>
                    <dd className="mt-1 text-[#F4F0E8]/80">
                      Search Console query pruning, authority building, and
                      conversion refinement on pages gaining impressions.
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                >
                  Request a quote
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ServiceFaqBlock faqs={service.faqs} sectionNumber="06" layout="list" />
      <ServiceQuoteFooter currentSlug={service.slug} />
    </>
  );
}
