import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Work — Online Delivery Across India & the US",
  description:
    "How True Space Digital delivers every service online: enquiry, video call, written plan, focused weekly work, and plain-English monthly reporting.",
  alternates: {
    canonical: "/how-we-work",
  },
};

const CADENCE_STAGES = [
  {
    numeral: "Step 01",
    timing: "Day 1",
    title: "Enquiry",
    summary:
      "You share your website, market (India, US, or both), and where things feel stuck.",
    details: [
      "Send a short message through our contact page or email info@truespacedigital.com.",
      "We read your website, look over public search visibility and page clarity, and confirm whether we can genuinely help before booking time.",
    ],
  },
  {
    numeral: "Step 02",
    timing: "Week 1",
    title: "Video call",
    summary:
      "A focused online call to ask direct questions and verify mutual fit.",
    details: [
      "Scheduled at a convenient IST or US morning overlap window.",
      "We talk plainly about what has already been tried, what customers ask before buying, and whether you need a single fix or ongoing channel work.",
    ],
  },
  {
    numeral: "Step 03",
    timing: "Week 1 – 2",
    title: "Written plan",
    summary:
      "Before active work begins, we audit existing accounts and deliver a clear written plan.",
    details: [
      "Verify admin ownership and tracking setup across analytics, Search Console, Google Ads, Meta Business Manager, CMS, and email tools.",
      "Lay out priorities for the first ninety days, exact deliverables, billing currency (INR or USD), and custom pricing upfront.",
    ],
  },
  {
    numeral: "Step 04",
    timing: "Weekly Online Work",
    title: "Work",
    summary:
      "We execute steadily each week inside accounts you own, paired with brief written updates.",
    details: [
      "Ship technical SEO fixes, search and paid social campaigns, editorial drafts, email sequences, or landing page updates on a weekly sprint rhythm.",
      "Send concise Friday notes covering what shipped, what needs your quick review, and what moves next week.",
    ],
  },
  {
    numeral: "Step 05",
    timing: "Monthly Cadence",
    title: "Monthly report",
    summary:
      "An honest monthly review showing what changed, what missed, and what adjusts next.",
    details: [
      "Report real indicators—qualified inquiries, non-branded search movement, click efficiency, and conversion behaviour—in plain English.",
      "Discuss tests that fell short alongside wins, and agree on the next thirty days' priorities over a short review call or written breakdown.",
    ],
  },
];

const COLLABORATION_MATRIX = [
  {
    area: "Time-zone alignment",
    india:
      "Full daytime working overlap across IST for Indian businesses, including video check-ins during regular business hours.",
    us: "Asynchronous sprint execution overnight US time, paired with scheduled morning Eastern / Pacific overlap windows for calls and reviews.",
  },
  {
    area: "Communication habits",
    india:
      "Written summaries, shared trackers, and focused video calls when decisions benefit from live conversation.",
    us: "Crisp written status notes waiting in your inbox at the start of the US workday, keeping calendars uncluttered.",
  },
  {
    area: "What we ask of clients",
    india:
      "One primary point of contact, timely feedback on drafts and creatives, and honest context on lead quality.",
    us: "Direct access to existing accounts under your ownership and open feedback from your sales follow-up.",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      {/* Dark Ink Header */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/20 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E4572E]"
              />
              <span>How We Work</span>
            </span>
            <span>100% Online Delivery</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#F4F0E8]">
                Enquiry, video call, written plan, work, and monthly report.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#F4F0E8]/85">
                Every True Space Digital service is delivered online across
                India and US time zones, following five plain steps so you
                always know what is happening now and why.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
              <Link
                href="/pricing"
                className="inline-flex min-h-[52px] items-center border border-[#F4F0E8]/45 px-5 py-3.5 text-sm font-semibold text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#12302A]"
              >
                View packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / Vertical Cadence Spine */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                  <span className="tabular-index">01</span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-6 bg-[#E4572E]"
                  />
                  <span>Online Delivery Cadence</span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] text-[#12302A]">
                  Five stages, never rushed.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#12302A]/85">
                  Whether you engage us for one channel or a multi-channel plan,
                  online collaboration follows the exact same transparent
                  sequence from initial note to monthly report.
                </p>
              </div>
            </div>

            <ol className="space-y-10 border-l-2 border-[#12302A]/20 pl-6 sm:pl-8 lg:col-span-8">
              {CADENCE_STAGES.map((stage) => (
                <li
                  key={stage.numeral}
                  className="relative border-b border-[#12302A]/16 pb-10 last:border-b-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 border-2 border-[#12302A] bg-[#E4572E] sm:-left-[39px]"
                  />
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                    <span className="text-[#E4572E]">{stage.numeral}</span>
                    <span>&middot;</span>
                    <span>{stage.timing}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-base font-medium text-[#12302A]">
                    {stage.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#12302A]/85">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#12302A]"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 02 / India & US Remote Rhythm Matrix */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
              <span className="tabular-index">02</span>
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
              <span>Remote Coordination</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] text-[#12302A] sm:text-4xl">
              How online work runs smoothly across India and the US.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#12302A]/20 border-y border-[#12302A]/20">
            {COLLABORATION_MATRIX.map((row) => (
              <div
                key={row.area}
                className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-serif text-xl font-medium text-[#12302A]">
                    {row.area}
                  </h3>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E4572E]">
                    India (IST)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#12302A]/85">
                    {row.india}
                  </p>
                </div>
                <div className="border-t border-[#12302A]/14 pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/75">
                    United States (EST / PST)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#12302A]/85">
                    {row.us}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Ownership & Clean Exit */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                <span className="tabular-index">03</span>
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
                <span>Account Ownership &amp; Notice</span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium text-[#12302A]">
                Everything we build lives in accounts you own.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#12302A]/85">
                We work inside your Google Ads, Meta Business Manager, Search
                Console, analytics, email service provider, and code
                repositories. Monthly engagements carry no multi-year lock-in
                and require 15 days&apos; written notice to cancel—read our{" "}
                <Link
                  href="/refund-and-cancellation-policy"
                  className="font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4"
                >
                  Refund and Cancellation Policy
                </Link>{" "}
                for complete details.
              </p>
            </div>

            <div className="border-t-2 border-[#12302A] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm leading-relaxed text-[#12302A]/85">
                Want to walk through your current setup on a short online call?
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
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
                  Read common FAQs &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
