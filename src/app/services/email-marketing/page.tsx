import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services-data";
import {
  ServiceBreadcrumb,
  ServiceFaqBlock,
  ServiceQuoteFooter,
} from "@/components/ServiceShared";

const service = getServiceBySlug("email-marketing")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: service.href,
  },
};

const LIFECYCLE_FLOWS = [
  {
    step: "Flow 01",
    name: "Welcome & Onboarding",
    detail:
      "First impressions that clarify what to expect next and point new subscribers to useful starting resources.",
  },
  {
    step: "Flow 02",
    name: "Inquiry & Lead Nurture",
    detail:
      "Thoughtful follow-ups addressing common buyer hesitations without aggressive daily discount blasts.",
  },
  {
    step: "Flow 03",
    name: "Post-Purchase Retention",
    detail:
      "Usage guidance, check-ins, and timely cross-sells built around actual customer milestones.",
  },
  {
    step: "Flow 04",
    name: "List Hygiene & Re-engagement",
    detail:
      "Respectful check-ins for quiet subscribers plus clean suppression rules so inbox reputation stays strong.",
  },
];

export default function EmailMarketingPage() {
  return (
    <>
      {/* Offset Header */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <ServiceBreadcrumb title={service.title} />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
                <span>{service.eyebrow}</span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#12302A]/80">
                {service.fitSummary}. {service.marketNote}.
              </p>
              <div className="mt-7">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                >
                  Request a quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                {service.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#12302A]/85">
                {service.lead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle Sequence Band (Inverted Dark Ink) */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F4F0E8]/20 pb-5">
            <h2 className="font-serif text-2xl font-medium text-[#F4F0E8]">
              Lifecycle sequences built before campaign volume
            </h2>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
              Always-on retention architecture
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_FLOWS.map((flow) => (
              <div key={flow.step} className="border-t border-[#F4F0E8]/20 pt-4">
                <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  {flow.step}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#F4F0E8]">
                  {flow.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/82">
                  {flow.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 Who it is for & 02 The problem */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                01 / Who it is for
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Companies turning one-time clicks into lasting relationships.
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <ul className="divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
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
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#12302A]/18 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                02 / The problem
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                Silent lists and damaged sender reputation.
              </h2>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#12302A]/85 lg:col-span-7">
              {service.theProblem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 What we do */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
            03 / What we do
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-medium text-[#12302A]">
            Deliverability discipline paired with calm, legible writing.
          </h2>

          <ol className="mt-10 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
            {service.whatWeDo.map((step, idx) => (
              <li
                key={step.heading}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E] sm:col-span-2">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-medium text-[#12302A] sm:col-span-4">
                  {step.heading}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#12302A]/85 sm:col-span-6">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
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
                Configured inside your own ESP.
              </h2>
              <dl className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                {service.whatYouReceive.map((item) => (
                  <div
                    key={item.item}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-semibold text-[#12302A] sm:col-span-5">
                      {item.item}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#12302A]/85 sm:col-span-7">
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
                Health beyond inflated open rates.
              </h2>
              <div className="mt-6 space-y-5">
                {service.howWeMeasureIt.map((metric) => (
                  <div
                    key={metric.metric}
                    className="border-l-2 border-[#E4572E] pl-4"
                  >
                    <h3 className="font-serif text-lg font-medium text-[#12302A]">
                      {metric.metric}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#12302A]/82">
                      {metric.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqBlock faqs={service.faqs} sectionNumber="06" layout="list" />
      <ServiceQuoteFooter currentSlug={service.slug} />
    </>
  );
}
