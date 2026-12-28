import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — Working Together, Services, Ownership & Billing",
  description:
    "Answers to common questions about working online with True Space Digital across India and the United States, campaign ownership, reporting, and custom quotes.",
  alternates: {
    canonical: "/faq",
  },
};

const FAQ_CATEGORIES = [
  {
    id: "working-together",
    number: "01",
    title: "Working Together",
    description: "Remote cadence, India/US time-zone overlap, and getting started.",
    items: [
      {
        q: "Where is True Space Digital based, and who do you work with?",
        a: "We are a remote-first digital marketing team based in India, delivering all services online for businesses in India, the United States, or both markets simultaneously.",
      },
      {
        q: "How do meetings and updates work across Indian and US time zones?",
        a: "Day-to-day execution runs asynchronously with concise written weekly summaries. When live calls are useful—such as onboarding reviews or monthly check-ins—we schedule overlap windows matching IST afternoons/evenings with US Eastern and Pacific mornings.",
      },
      {
        q: "How fast can work begin after we approve a proposal?",
        a: "Once a proposal is agreed, onboarding begins as soon as initial account access and advance settlement are complete—starting with our Baseline Audit in the first one to two weeks.",
      },
      {
        q: "What do you need from our team each week?",
        a: "One clear point of contact for timely approvals on copy, creative, or site changes, plus candid feedback on lead quality from your sales team so campaigns stay anchored to real buyer conversations.",
      },
    ],
  },
  {
    id: "strategy-services",
    number: "02",
    title: "Strategy, Services & Outcomes",
    description: "Channel choice, copy creation, and realistic expectations.",
    items: [
      {
        q: "Why do you not guarantee Google rankings or fixed sales results?",
        a: "Search engines, ad platforms, market demand, and competitor pricing change independently of any agency. We guarantee thorough technical execution, clean campaign structure, honest measurement, and active refinement—never promises nobody can control.",
      },
      {
        q: "Can we start with just one service instead of a multi-channel package?",
        a: "Yes. Many clients begin with our Foundation package—focusing on a landing page overhaul, technical SEO audit, or single acquisition channel—and expand only when the baseline justifies it.",
      },
      {
        q: "How do you handle differences between Indian and US buyers?",
        a: "We research search behaviour, buyer trust triggers, currency framing, and product positioning separately for each region rather than running identical copy across both countries.",
      },
      {
        q: "Do you write the website copy, ad copy, and articles?",
        a: "Yes. We write the copy, editorial briefs, email sequences, and landing page copy based on discovery notes and your subject-matter input, and share everything for factual approval before publishing.",
      },
    ],
  },
  {
    id: "ownership-reporting",
    number: "03",
    title: "Ownership, Platforms & Reporting",
    description: "Account control, data privacy, and monthly reviews.",
    items: [
      {
        q: "Who owns our ad accounts, analytics, domains, and website code?",
        a: "You do. Every domain, ad account, analytics property, email list, and repository remains registered under your company's ownership. We connect via standard agency or collaborator permissions.",
      },
      {
        q: "What does a typical monthly report include?",
        a: "A plain-English summary showing what work shipped during the month, movement across meaningful indicators (qualified inquiries, non-branded search traffic, conversion rates, or cost per qualified lead), what fell short, and what we are adjusting next.",
      },
      {
        q: "How does cookie consent affect marketing measurement?",
        a: "We respect regional consent standards—including loading non-essential analytics or ad scripts only after explicit user consent where required—and pair platform metrics with direct form and CRM attribution.",
      },
      {
        q: "What platforms or tools do you work inside?",
        a: "Across web builds we work commonly with Next.js, TypeScript, Tailwind CSS, WordPress, and Webflow; for channels we work inside Google Search Console, GA4, Google Ads, Meta Business Manager, LinkedIn, and leading email tools.",
      },
    ],
  },
  {
    id: "quotes-billing",
    number: "04",
    title: "Quotes, Billing & Cancellation",
    description: "Custom scoping, ad budgets, notice periods, and refunds.",
    items: [
      {
        q: "Why does the Pricing page ask us to request a quote instead of listing numbers?",
        a: "Scope varies dramatically depending on market footprint, starting website quality, channel count, and content output. Custom quoting ensures you neither overpay for unused capacity nor get surprised by out-of-scope extras.",
      },
      {
        q: "Which currencies do you invoice in?",
        a: "Indian businesses are invoiced in INR with applicable tax details; United States clients are invoiced in USD. All billing details are confirmed clearly inside each written proposal.",
      },
      {
        q: "Is ad spend paid through True Space Digital?",
        a: "No. Media spend for Google Ads or Meta Ads is billed directly by the platform to your own payment method. That keeps spend 100% transparent and free of hidden markups.",
      },
      {
        q: "How do cancellations and refunds work?",
        a: "Monthly engagements require 15 days' written notice (sent via info@truespacedigital.com or our contact form) to cancel. Advance retainers cover work already carried out, unused advance amounts are refundable, and platform ad spend paid directly to ad networks is non-refundable through us.",
      },
    ],
  },
];

export default function FaqPage() {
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
              <span>Frequently Asked Questions</span>
            </span>
            <span>01 — 04 Categories</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                Straight answers before we ever begin.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-[#12302A]/85">
                How engagements operate, what stays yours, and how quotes and
                cancellations work. Have a specific question?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4"
                >
                  Write to us directly
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Index + Categorised Disclosure List */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <nav
                aria-label="FAQ categories"
                className="border-t-2 border-[#12302A] pt-5 lg:sticky lg:top-24"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                  Jump to section
                </p>
                <ul className="mt-4 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16">
                  {FAQ_CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <a
                        href={`#${category.id}`}
                        className="group flex min-h-[48px] items-center justify-between py-3 text-sm font-semibold text-[#12302A]/85 hover:text-[#12302A]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="tabular-index text-xs text-[#E4572E]">
                            {category.number}
                          </span>
                          <span>{category.title}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                        >
                          &rarr;
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[52px] w-full items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                  >
                    Request a quote
                  </Link>
                </div>
              </nav>
            </aside>

            <div className="space-y-16 lg:col-span-8">
              {FAQ_CATEGORIES.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24"
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                    <span className="tabular-index">{category.number}</span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-6 bg-[#E4572E]"
                    />
                    <span>{category.title}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#12302A]/80">
                    {category.description}
                  </p>

                  <div className="mt-6 divide-y divide-[#12302A]/18 border-y border-[#12302A]/18">
                    {category.items.map((item) => (
                      <details key={item.q} className="group py-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left font-serif text-xl font-medium leading-snug text-[#12302A] [&::-webkit-details-marker]:hidden">
                          <span>{item.q}</span>
                          <span
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 font-sans text-lg font-medium text-[#12302A] transition-transform duration-200 group-open:rotate-45 motion-reduce:transform-none"
                          >
                            +
                          </span>
                        </summary>
                        <p className="mt-3 pr-6 text-[15px] leading-relaxed text-[#12302A]/85">
                          {item.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Invitation */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                Still have a specific question about your business?
              </h2>
              <p className="mt-2 text-base text-[#12302A]/85">
                Send a note through our contact page and we will respond directly.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
            >
              Ask via contact form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
