import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing & Packages — Custom Quotes for India & US",
  description:
    "Explore three structured marketing packages from True Space Digital—Foundation, Growth Direction, and Full-Funnel Partnership. Custom quotes tailored to your scope.",
  alternates: {
    canonical: "/pricing",
  },
};

const PACKAGES = [
  {
    number: "Package 01",
    slug: "foundation",
    name: "Foundation",
    subtitle: "Clarity, tracking, and single-channel groundwork",
    whoItFits:
      "Businesses fixing conversion bottlenecks, unclear messaging, incomplete analytics, or core technical search foundations before scaling ongoing marketing.",
    included: [
      "Full baseline audit covering site clarity, analytics events, and Search Console or ad account setup",
      "Messaging hierarchy and core landing page improvements or technical SEO cleanup",
      "Prioritized 90-day direction roadmap your internal team or ours can execute cleanly",
      "Clean handover of all documented assets, checklists, and tracking configurations",
    ],
    cadence: "Focused sprint engagement or single-channel starting baseline",
  },
  {
    number: "Package 02",
    slug: "growth-direction",
    name: "Growth Direction",
    subtitle: "Coordinated execution across two to three core channels",
    whoItFits:
      "Businesses in India or the United States with a validated offer ready to generate steady qualified leads or customer demand across complementary channels.",
    included: [
      "Ongoing execution across your selected channel pairing (such as SEO + Content, Google & Meta Ads + Landing Pages, or Social + Email)",
      "Weekly execution sprints covering campaigns, copy updates, negative keyword hygiene, and creative tests",
      "Continuous landing page and funnel feedback to keep post-click conversion clear",
      "Monthly plain-English performance review with next-cycle priorities",
    ],
    cadence: "Ongoing monthly retainer (15 days' written cancellation notice)",
  },
  {
    number: "Package 03",
    slug: "full-funnel-partnership",
    name: "Full-Funnel Partnership",
    subtitle: "Unified multi-channel and cross-border execution",
    whoItFits:
      "Growing companies competing across Indian and/or US markets that want acquisition, content, lifecycle retention, and landing pages steered under one roof.",
    included: [
      "Coordinated planning and execution across search, paid media, social presence, editorial content, email sequences, and landing pages",
      "Distinct regional messaging and landing variants where Indian and US buyer expectations differ",
      "Dedicated weekly written briefs plus scheduled IST / US overlap review sessions",
      "Integrated attribution tracking across paid, organic, email, and direct inquiry sources",
    ],
    cadence: "Comprehensive monthly partnership with executive check-ins",
  },
];

const QUOTE_DRIVERS = [
  {
    factor: "Active channels & depth",
    detail:
      "Managing Google Search alongside SEO and lifecycle email involves very different weekly production volume than single-channel landing page work.",
  },
  {
    factor: "Market footprint",
    detail:
      "Targeting a single Indian metro or US region differs from running separate messaging, currencies, and campaigns across both countries.",
  },
  {
    factor: "Starting technical readiness",
    detail:
      "An up-to-date site with working conversion tracking moves straight into growth sprints, while older setups need baseline repair first.",
  },
  {
    factor: "Creative & content output",
    detail:
      "Monthly article depth, ad creative testing cadence, and custom landing page requirements shape the actual team hours needed.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/18 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E4572E]"
              />
              <span>Pricing &amp; Packages</span>
            </span>
            <span>Custom Scoped · INR &amp; USD</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                Three engagement structures, priced to real scope.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#12302A]/85 sm:text-lg">
                We do not publish generic price tags on this page because a
                single-market foundation cleanup and a dual-country multi-channel
                program require completely different effort. Request a quote for
                an exact scope tailored to your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stepped Architectural Package Bands */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="space-y-12">
            {PACKAGES.map((pkg, index) => (
              <article
                key={pkg.slug}
                className={`border-t-2 border-[#12302A] pt-8 ${
                  index === 1 ? "lg:ml-8" : index === 2 ? "lg:ml-16" : ""
                }`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <p className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                      {pkg.number}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-medium text-[#12302A] sm:text-4xl">
                      {pkg.name}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-[#12302A]">
                      {pkg.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#12302A]/82">
                      {pkg.whoItFits}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={`/contact?package=${encodeURIComponent(pkg.slug)}`}
                        className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                      >
                        Request a quote
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-[#12302A]/16 pt-6 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                      What is included
                    </p>
                    <ul className="mt-4 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
                      {pkg.included.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-3 py-3.5 text-[15px] leading-relaxed text-[#12302A]/88"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E4572E]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/70">
                      Structure: {pkg.cadence}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Shapes a Quote (Dark Band) */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                How Quotes Are Built
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.14] text-[#F4F0E8]">
                Four variables that determine your proposal.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F0E8]/82">
                Every written proposal separates agency fees clearly from
                direct platform media budgets—paid straight to Google or Meta
                from your own account—and lists deliverables in plain English.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#F4F0E8]/20 pt-8 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:pt-0">
              {QUOTE_DRIVERS.map((item, idx) => (
                <div
                  key={item.factor}
                  className="border-t border-[#F4F0E8]/20 pt-4"
                >
                  <span className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#F4F0E8]">
                    {item.factor}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/82">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Clarity Note */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                Commercial Terms &amp; Transparency
              </p>
              <h2 className="mt-3 font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                Straightforward terms in INR or USD—with no hidden ad markups.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#12302A]/85">
                Indian clients are billed in INR with applicable tax details;
                US clients are billed in USD. Monthly retainers can be ended
                with 15 days&apos; written notice, and unused advance retainers
                outside work already delivered are refundable under our{" "}
                <Link
                  href="/refund-and-cancellation-policy"
                  className="font-semibold text-[#12302A] underline decoration-[#E4572E] underline-offset-4"
                >
                  Refund and Cancellation Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
              <Link
                href="/faq"
                className="text-sm font-semibold text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
              >
                Read billing &amp; scope FAQs &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
