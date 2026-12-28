import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SERVICES_OVERVIEW } from "@/lib/site";
import {
  HandCircleAccent,
  HandMarginArrow,
  HandUnderline,
} from "@/components/HandDrawnSvg";

export const metadata: Metadata = {
  title: `${BRAND.name} — Online Digital Marketing for India & the US`,
  description:
    "You're posting. You're running ads. Do you know what's working? True Space Digital is a small online marketing team serving businesses in India and the United States.",
  alternates: {
    canonical: "/",
  },
};

const SAMPLE_AUDIT_ITEMS = [
  {
    surface: "Homepage headline",
    found:
      '"Hand-roasted craft coffee since day one" sits at the top of the page—no mention of wholesale, office plans, or shipping regions.',
    note: "Rewrite the first screen so visitors immediately see what you sell, where you ship, and how to order.",
  },
  {
    surface: "Google & Meta Ads",
    found:
      "Paid clicks for US gift boxes land straight on the general Indian homepage showing prices in rupees.",
    note: "Route US ad clicks to a dedicated USD landing page with clear delivery dates.",
  },
  {
    surface: "Search & Content",
    found:
      "Twenty lifestyle articles exist, yet zero pages target commercial searches like office coffee subscriptions or wholesale beans.",
    note: "Keep the stories, then build two clear commercial pages around what buyers actually search.",
  },
  {
    surface: "Follow-up & Email",
    found:
      "First-time buyers get a payment receipt and nothing else for three months until a festive discount email arrives.",
    note: "Add a simple two-step welcome and brew-guide flow before running re-order promos.",
  },
];

const DELIVERY_STEPS = [
  {
    step: "1. Enquiry",
    detail:
      "Send your website and a quick note on what feels off via our contact form or email.",
  },
  {
    step: "2. Video call",
    detail:
      "We meet online for a straight conversation about your business—no pressure or slide pitch.",
  },
  {
    step: "3. Written plan",
    detail:
      "You get a clear written scope, priorities for the first ninety days, and an exact quote.",
  },
  {
    step: "4. Work",
    detail:
      "We execute online inside your own accounts and send short written updates every week.",
  },
  {
    step: "5. Monthly report",
    detail:
      "An honest monthly review showing what changed, what underperformed, and what shifts next.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Honest Letter Opening */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <h1 className="max-w-3xl font-serif text-[clamp(2.15rem,4.7vw,3.9rem)] font-medium leading-[1.09] tracking-[-0.025em] text-[#12302A]">
                You&apos;re posting. You&apos;re running ads. Do you know
                what&apos;s working?
              </h1>

              <div className="mt-9 max-w-[60ch] space-y-6 text-lg leading-[1.72] text-[#12302A]/90">
                <p>
                  Most businesses we meet across India and the US aren&apos;t
                  short on effort. Someone is publishing posts, adjusting ad
                  budgets, or approving articles every week. Yet when we ask{" "}
                  <HandUnderline variant={1}>
                    which work actually brought the last ten good customers
                  </HandUnderline>
                  , nobody has a clear answer.
                </p>

                <p>
                  Usually, the problem isn&apos;t the ad platform or the
                  algorithm. Ads send people to pages that never say clearly
                  what you sell. Search pages chase broad terms buyers never
                  use. Inquiry forms and emails go quiet after day one. Fixing{" "}
                  <HandUnderline variant={2}>
                    three or four small basics first
                  </HandUnderline>{" "}
                  nearly always matters more than increasing spend.
                </p>

                <p>
                  We are a small remote team working online from India with
                  businesses in India and the United States. We don&apos;t
                  promise guaranteed Google rankings, we don&apos;t hide numbers
                  inside padded slide decks, and every ad account, analytics
                  property, and line of code stays under your own name.
                </p>

                <p className="pt-2 font-serif text-xl italic text-[#12302A]">
                  — The True Space Digital team
                </p>

                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center text-lg font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-6 hover:text-[#12302A]/75"
                  >
                    Tell us what you&apos;re stuck on &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Hand-marked Margin Notes */}
            <aside
              aria-label="Margin notes on the letter"
              className="lg:col-span-4 lg:pt-28"
            >
              <div className="border-l-2 border-[#E4572E] pl-5 lg:border-l-0 lg:pl-0">
                <HandMarginArrow className="hidden h-8 w-16 lg:block" />
                <p className="mt-1 font-serif text-base italic leading-relaxed text-[#12302A]/85">
                  Note from our desk: before suggesting bigger budgets, we look
                  at where real prospects quietly drop off between the click and
                  the reply.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* What we'd check first — Marked-up Sample Audit */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-block border border-[#12302A] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]">
              Example
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-[#12302A] sm:text-4xl">
              What we&apos;d check first
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#12302A]/85">
              Below is a sample marked-up review of a{" "}
              <strong className="font-semibold">fictional business</strong>{" "}
              (Kaveri Roasters, an imaginary coffee company selling in India and
              shipping to US customers) to show how we spot leaks before writing
              a plan.
            </p>
          </div>

          <div className="mt-10 border border-[#12302A] bg-[#F4F0E8] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/20 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
              <span>Example Audit Sheet · Fictional Business</span>
              <span>
                Priority:{" "}
                <HandCircleAccent>Fix clarity first</HandCircleAccent>
              </span>
            </div>

            <div className="divide-y divide-[#12302A]/18">
              {SAMPLE_AUDIT_ITEMS.map((row) => (
                <div
                  key={row.surface}
                  className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-3">
                    <p className="font-serif text-xl font-medium text-[#12302A]">
                      {row.surface}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      What we see on day one
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#12302A]/85">
                      {row.found}
                    </p>
                  </div>
                  <div className="border-l-2 border-[#E4572E] pl-4 lg:col-span-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]">
                      Margin mark-up
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-[#12302A]">
                      {row.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-[#12302A]/18 pt-4 text-xs text-[#12302A]/75">
              Example only: Kaveri Roasters is a fictional business used purely
              to illustrate our audit process.
            </p>
          </div>
        </div>
      </section>

      {/* Services as a plain readable list, one line each, not cards */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-[#12302A]">
                Services we deliver online
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#12302A]/85">
                Start with the single channel that needs attention now, or
                combine two or three cleanly.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#12302A]/75"
              >
                Read all service details &rarr;
              </Link>
            </div>

            <ul className="divide-y divide-[#12302A]/18 border-y border-[#12302A]/18 lg:col-span-8">
              {SERVICES_OVERVIEW.map((service) => (
                <li key={service.slug} className="py-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <Link
                      href={service.href}
                      className="shrink-0 font-serif text-xl font-medium text-[#12302A] underline decoration-[#E4572E]/70 decoration-1 underline-offset-4 hover:decoration-[#E4572E] hover:decoration-2"
                    >
                      {service.title}
                    </Link>
                    <p className="text-[15px] leading-relaxed text-[#12302A]/82 sm:text-right">
                      {service.oneLineDescription}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How Online Delivery Works */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-[#F4F0E8] sm:text-4xl">
              How online delivery works
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#F4F0E8]/82">
              All work is delivered online from India for businesses across
              India and the US, in five straightforward steps.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#F4F0E8]/20 pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {DELIVERY_STEPS.map((item) => (
              <li
                key={item.step}
                className="border-l border-[#F4F0E8]/20 pl-4 lg:border-l-0 lg:border-t lg:border-[#F4F0E8]/20 lg:pl-0 lg:pt-4"
              >
                <h3 className="font-serif text-xl font-medium text-[#F4F0E8]">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/82">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#F4F0E8]/20 pt-8">
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
            >
              Request a quote
            </Link>
            <Link
              href="/how-we-work"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#F4F0E8] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#F4F0E8]/85"
            >
              See full delivery process &rarr;
            </Link>
            <Link
              href="/pricing"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#F4F0E8]/85 underline underline-offset-4 hover:text-[#F4F0E8]"
            >
              Explore packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
