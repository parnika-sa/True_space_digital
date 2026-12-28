import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Online Digital Marketing Agency in India",
  description:
    "Learn how True Space Digital works online as a remote-first digital marketing agency in India serving businesses across India and the United States.",
  alternates: {
    canonical: "/about",
  },
};

const COMMITMENTS = [
  {
    title: "Clarity before budget scale",
    detail:
      "We verify who is buying, what problem matters most, and how your website explains your offer before spending heavily on traffic.",
  },
  {
    title: "Client ownership from day one",
    detail:
      "Domains, ad accounts, analytics properties, email lists, and code repositories remain registered to your business at all times.",
  },
  {
    title: "Plain-English reporting",
    detail:
      "Monthly reviews report what shipped, what qualified demand shifted, what did not work, and what we plan to adjust next.",
  },
  {
    title: "Honest market separation",
    detail:
      "Indian and US markets receive separate keyword research, messaging nuance, and buyer framing instead of copied global templates.",
  },
];

const REFUSALS = [
  {
    title: "No promised rankings or guaranteed sales",
    detail:
      "Search algorithms, auction competition, and offer fit sit outside any agency's control. We promise disciplined online execution, never fabricated outcomes.",
  },
  {
    title: "No hidden markup on ad budgets",
    detail:
      "You pay Google and Meta directly through your own billing profiles. Our fees reflect planning, creative, management, and technical work only.",
  },
  {
    title: "No padded vanity metrics",
    detail:
      "Rising impressions mean very little if visitors fail to understand your offer or contact forms stay silent. We track indicators tied to real business movement.",
  },
  {
    title: "No unnecessary channel bloat",
    detail:
      "If fixing your landing page matters more right now than launching a new social channel, we say so plainly rather than expanding retainers.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Header */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/18 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E4572E]"
              />
              <span>About Us</span>
            </span>
            <span>Practice &amp; Principles</span>
          </div>

          <div className="mt-10 max-w-4xl">
            <h1 className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#12302A]">
              A small remote marketing team built for clear, accountable work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#12302A]/85 sm:text-xl">
              True Space Digital is an online digital marketing agency based in
              India, serving businesses in India and the United States across
              search, paid ads, content, social media, email, and web pages.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Letter with Sticky Left Coordinates */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="border-t-2 border-[#12302A] pt-6 lg:sticky lg:top-24">
                <div className="flex items-center justify-between">
                  <BrandMark variant="light" size={34} />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                    Practice Overview
                  </span>
                </div>

                <dl className="mt-6 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      Delivery model
                    </dt>
                    <dd className="mt-1 font-medium text-[#12302A]">
                      100% online from India
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      Markets served
                    </dt>
                    <dd className="mt-1 font-medium text-[#12302A]">
                      India and the United States
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      Email
                    </dt>
                    <dd className="mt-1 font-medium text-[#12302A]">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="underline decoration-[#E4572E] decoration-2 underline-offset-4"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      Core disciplines
                    </dt>
                    <dd className="mt-1 font-medium text-[#12302A]">
                      SEO, Social Media, Paid Ads, Content, Email, Web Pages
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                01 / Why we work this way
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] text-[#12302A] sm:text-4xl">
                Most businesses do not have a channel shortage. They have a
                clarity problem.
              </h2>

              <div className="mt-7 max-w-[65ch] space-y-5 text-base leading-[1.75] text-[#12302A]/88 sm:text-[17px]">
                <p>
                  Too many marketing engagements begin with tactics chosen out
                  of habit. A company turns on paid ads before checking whether
                  its landing page explains who the offer serves. Another
                  publishes blog posts weekly without mapping how actual buyers
                  search or evaluate alternatives. Months later, budgets have
                  been spent, reports look busy, and leadership still cannot
                  tell what is working.
                </p>
                <p>
                  True Space Digital was built around keeping the room clear and
                  focused. Before spending meaningfully on traffic or content
                  volume, we check the basics—offer clarity, technical tracking,
                  site speed, and buyer intent—so each channel performs one
                  explicit job.
                </p>
                <p>
                  Delivering all services online from India keeps our structure
                  lean and focused on the actual craft rather than office
                  overhead. Deep work happens quietly in written briefs,
                  spreadsheets, code editors, and campaign managers—paired with
                  planned video calls and written updates across Indian and US
                  time zones.
                </p>
                <p>
                  Working across India and the United States also teaches
                  respect for context. Search phrasing, price framing, design
                  density, and trust expectations look very different in Mumbai
                  or Bengaluru than they do in Austin or New York. When a client
                  serves either market—or expands from one to the other—we
                  build pages and campaigns directly for the people reading them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Principles Contrast Ledger */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
              <span className="tabular-index">02</span>
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
              <span>Working Standards</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] text-[#F4F0E8] sm:text-4xl">
              What we commit to—and what we leave out.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[#F4F0E8]/20 pt-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                What you can expect from us
              </h3>
              <dl className="mt-5 divide-y divide-[#F4F0E8]/18 border-y border-[#F4F0E8]/18">
                {COMMITMENTS.map((item) => (
                  <div key={item.title} className="py-5">
                    <dt className="font-serif text-xl font-medium text-[#F4F0E8]">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/82">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                What we deliberately refuse
              </h3>
              <dl className="mt-5 divide-y divide-[#F4F0E8]/18 border-y border-[#F4F0E8]/18">
                {REFUSALS.map((item) => (
                  <div key={item.title} className="py-5">
                    <dt className="font-serif text-xl font-medium text-[#F4F0E8]">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/82">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / Next Steps */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-8 border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                03 / Next Steps
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#12302A]">
                See how online delivery runs, or write to our team.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#12302A]/85">
                Explore our five-step online workflow, or send your website URL
                and what feels stuck.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
              <Link
                href="/how-we-work"
                className="inline-flex min-h-[52px] items-center border border-[#12302A] px-5 py-3.5 text-sm font-semibold text-[#12302A] hover:bg-[#12302A] hover:text-[#F4F0E8]"
              >
                How we work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
