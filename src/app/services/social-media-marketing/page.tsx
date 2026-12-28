import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("social-media-marketing")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

const CHANNEL_PILLARS = [
  {
    code: "Pillar A",
    name: "Positioning & POV",
    detail: "Explain how your team thinks—not recycled generic tips.",
  },
  {
    code: "Pillar B",
    name: "Product & Proof",
    detail: "Show real workflows, comparisons, and practical edge cases.",
  },
  {
    code: "Pillar C",
    name: "Buyer Questions",
    detail: "Turn repetitive sales-call doubts into crisp visual breakdowns.",
  },
  {
    code: "Pillar D",
    name: "Market Context",
    detail: "Speak directly to Indian or US industry nuances without fluff.",
  },
];

export default function SocialMediaMarketingPage() {
  return (
    <>
      {/* Inverted Dark Ink Split Hero */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/services"
                  className="hover:underline underline-offset-4"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#F4F0E8]">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4F0E8]">
                {service.headline}
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-[#F4F0E8]/85">
                {service.lead}
              </p>
              <div className="mt-6">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                >
                  Request a quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Pillar Strip */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 divide-y divide-[#12302A]/18 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {CHANNEL_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="pt-4 sm:border-l sm:border-[#12302A]/18 sm:pl-5 sm:pt-0 first:border-l-0 first:pl-0 first:pt-0"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  {pillar.code}
                </p>
                <h2 className="mt-2 font-serif text-xl font-medium text-[#12302A]">
                  {pillar.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#12302A]/82">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 & 02 Side-by-Side Asymmetric Contrast */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                01 / Who it is for
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Teams that want authority instead of filler.
              </h2>
              <ul className="mt-6 space-y-4 text-base leading-relaxed text-[#12302A]/85">
                {service.whoItIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#E4572E]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#12302A]/18 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                02 / The problem
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Posting daily without anything worth reading.
              </h2>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-[#12302A]/85">
                {service.theProblem.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 border-l-2 border-[#E4572E] pl-5 text-sm leading-relaxed text-[#12302A]">
                <strong className="font-semibold">Market note:</strong>{" "}
                {service.marketNote}. {service.cadenceNote}.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 What we do */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
              03 / What we do
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
              From voice calibration to monthly review.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#12302A]/18 pt-8 md:grid-cols-2">
            {service.whatWeDo.map((step, index) => (
              <div key={step.heading} className="border-b border-[#12302A]/16 pb-6">
                <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  Step 0{index + 1}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#12302A]">
                  {step.heading}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#12302A]/85">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 What you receive & 05 How we measure it */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                04 / What you receive
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Deliverables delivered ahead of publish.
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

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                05 / How we measure it
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Engagement that reaches your site.
              </h2>
              <ul className="mt-6 space-y-5">
                {service.howWeMeasureIt.map((metric) => (
                  <li
                    key={metric.metric}
                    className="border-b border-[#12302A]/16 pb-4"
                  >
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
