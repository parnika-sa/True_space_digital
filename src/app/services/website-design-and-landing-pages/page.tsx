import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceBreadcrumb,
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("website-design-and-landing-pages")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

const SPEC_PILLARS = [
  { label: "01", spec: "Message Clarity", note: "Headline and offer obvious in five seconds" },
  { label: "02", spec: "Mobile-First", note: "Tested cleanly from 360px phones upward" },
  { label: "03", spec: "Speed Discipline", note: "Lightweight assets and low script overhead" },
  { label: "04", spec: "Accessibility", note: "WCAG 2.1 AA contrast and keyboard flow" },
];

export default function WebsiteDesignAndLandingPagesPage() {
  return (
    <>
      {/* Blueprint Spec Header */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <ServiceBreadcrumb title={service.title} />

          <div className="mt-8 border border-[#12302A]/25 p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/18 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-2 w-2 bg-[#E4572E]" />
                <span>{service.eyebrow}</span>
              </span>
              <span>Spec Sheet · India &amp; United States</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-[clamp(2.25rem,4.8vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                  {service.headline}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#12302A]/85">
                  {service.lead}
                </p>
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

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#12302A]/18 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {SPEC_PILLARS.map((item) => (
                <div key={item.label}>
                  <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                    Spec {item.label}
                  </span>
                  <p className="mt-1 font-serif text-lg font-medium text-[#12302A]">
                    {item.spec}
                  </p>
                  <p className="mt-1 text-sm text-[#12302A]/80">{item.note}</p>
                </div>
              ))}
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
                When your offer is stronger than your website makes it look.
              </h2>
              <ul className="mt-6 space-y-4 text-base leading-relaxed text-[#12302A]/85">
                {service.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-[#12302A]/25 pl-4"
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
                Decoration and bloat hide what buyers actually need to see.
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

      {/* 03 What we do */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                03 / What we do
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#F4F0E8]">
                Copy, wireframe, code, and QA built together.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F0E8]/80">
                {service.cadenceNote}. {service.marketNote}.
              </p>
            </div>

            <ol className="divide-y divide-[#F4F0E8]/20 border-y border-[#F4F0E8]/20 lg:col-span-8">
              {service.whatWeDo.map((step, idx) => (
                <li key={step.heading} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-index text-xs font-semibold text-[#E4572E]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#F4F0E8]">
                      {step.heading}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#F4F0E8]/82">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 04 What you receive & 05 How we measure it */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                04 / What you receive
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Production deliverables with clean ownership.
              </h2>
              <dl className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                {service.whatYouReceive.map((deliv) => (
                  <div key={deliv.item} className="py-4">
                    <dt className="font-semibold text-[#12302A]">{deliv.item}</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-[#12302A]/85">
                      {deliv.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                05 / How we measure it
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Speed, legibility, and completed actions.
              </h2>
              <ul className="mt-6 space-y-5 border-t border-[#12302A]/18 pt-6">
                {service.howWeMeasureIt.map((metric) => (
                  <li key={metric.metric}>
                    <p className="font-serif text-lg font-medium text-[#12302A]">
                      {metric.metric}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#12302A]/82">
                      {metric.purpose}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqBlock faqs={service.faqs} sectionNumber="06" layout="split" />
      <ServiceQuoteFooter currentSlug={service.slug} />
    </>
  );
}
