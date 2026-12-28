import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_DETAIL } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Services — SEO, Paid Ads, Social, Content, Email & Web",
  description:
    "Explore six online digital marketing services from True Space Digital for businesses in India and the United States.",
  alternates: {
    canonical: "/services",
  },
};

const STARTING_POINTS = [
  {
    signal: "Situation A",
    symptom: "Visitors arrive, read briefly, and leave without inquiring",
    recommendation:
      "Start with Website Design and Landing Pages—and align core messaging before buying more traffic.",
    href: "/services/website-design-and-landing-pages",
    linkLabel: "Website Design and Landing Pages",
  },
  {
    signal: "Situation B",
    symptom: "Buyers already search for your category every day",
    recommendation:
      "Combine SEO for durable inbound pages with Google Search Ads to test high-intent terms immediately.",
    href: "/services/seo",
    linkLabel: "SEO & Search Capture",
  },
  {
    signal: "Situation C",
    symptom: "Longer B2B buying cycles or repeat customer potential",
    recommendation:
      "Pair Content Marketing and Social Media Marketing with structured Email lifecycle sequences.",
    href: "/services/content-marketing",
    linkLabel: "Content & Retention",
  },
];

export default function ServicesOverviewPage() {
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
              <span>Services Directory</span>
            </span>
            <span>01 — 06 Disciplines</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                Six channels, each given a clear job.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#12302A]/85 sm:text-lg">
                All six services are delivered online from India for businesses
                in India and the US. Start with the single discipline blocking
                growth right now, or combine search, paid media, content, email,
                and landing pages into one coordinated plan.
              </p>
            </div>
          </div>

          {/* Quick Jump Strip */}
          <nav
            aria-label="Service index"
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-[#12302A]/18 pt-5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {SERVICES_DETAIL.map((service) => (
              <a
                key={service.slug}
                href={`#service-${service.slug}`}
                className="group flex min-h-[44px] items-baseline gap-2 text-sm font-medium text-[#12302A]/85 hover:text-[#12302A]"
              >
                <span className="tabular-index text-xs font-semibold text-[#12302A]/60 group-hover:text-[#E4572E]">
                  {service.index}
                </span>
                <span className="underline decoration-[#12302A]/25 underline-offset-4 group-hover:decoration-[#E4572E]">
                  {service.title}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Staggered Alternating Service Directory */}
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
          <div className="divide-y divide-[#12302A]/20">
            {SERVICES_DETAIL.map((service, idx) => {
              const isOffset = idx % 2 === 1;

              return (
                <article
                  key={service.slug}
                  id={`service-${service.slug}`}
                  className="scroll-mt-24 py-12 sm:py-16"
                >
                  <div
                    className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 ${
                      isOffset ? "lg:pl-10" : ""
                    }`}
                  >
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                        <span className="tabular-index">{service.index}</span>
                        <span
                          aria-hidden="true"
                          className="h-[2px] w-5 bg-[#E4572E]"
                        />
                        <span>{service.fitSummary}</span>
                      </div>

                      <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] text-[#12302A] sm:text-4xl">
                        <Link
                          href={service.href}
                          className="hover:underline hover:decoration-[#E4572E] hover:underline-offset-4"
                        >
                          {service.title}
                        </Link>
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-[#12302A]/85">
                        {service.lead}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Link
                          href={service.href}
                          className="inline-flex min-h-[44px] items-center border border-[#12302A] px-5 py-2.5 text-sm font-semibold text-[#12302A] transition-colors hover:bg-[#12302A] hover:text-[#F4F0E8]"
                        >
                          Read full scope &rarr;
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.slug)}`}
                          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#12302A]/80"
                        >
                          Request a quote
                        </Link>
                      </div>
                    </div>

                    <div className="border-t border-[#12302A]/16 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                        Core deliverables &amp; focus
                      </p>
                      <dl className="mt-4 divide-y divide-[#12302A]/14 border-y border-[#12302A]/14">
                        {service.whatYouReceive.slice(0, 3).map((deliv) => (
                          <div
                            key={deliv.item}
                            className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-4"
                          >
                            <dt className="text-sm font-semibold text-[#12302A] sm:col-span-5">
                              {deliv.item}
                            </dt>
                            <dd className="text-sm leading-relaxed text-[#12302A]/82 sm:col-span-7">
                              {deliv.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 text-xs font-medium text-[#12302A]/75">
                        {service.marketNote} &middot; {service.cadenceNote}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Diagnostic Guide (Inverted Deep Ink Green Band) */}
      <section data-surface="dark" className="bg-[#12302A] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0E8]/75">
                <span>Diagnostic</span>
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] text-[#F4F0E8]">
                Not sure which service comes first?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F0E8]/82">
                Sequence matters more than adding channels. Match where your
                funnel leaks today before expanding budget.
              </p>
            </div>

            <div className="divide-y divide-[#F4F0E8]/20 border-y border-[#F4F0E8]/20 lg:col-span-8">
              {STARTING_POINTS.map((point) => (
                <div
                  key={point.signal}
                  className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                      {point.signal}
                    </p>
                    <p className="mt-1.5 font-serif text-lg font-medium text-[#F4F0E8]">
                      {point.symptom}
                    </p>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-sm leading-relaxed text-[#F4F0E8]/85">
                      {point.recommendation}
                    </p>
                    <Link
                      href={point.href}
                      className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#F4F0E8] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#F4F0E8]/85"
                    >
                      Explore {point.linkLabel} &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Quote Strip */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-medium text-[#12302A]">
                Ready to scope the right combination?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#12302A]/85">
                Tell us which channels you are considering and where your buyers
                are located. We will send a plain-English recommendation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
              <Link
                href="/pricing"
                className="inline-flex min-h-[52px] items-center border border-[#12302A] px-6 py-3.5 text-base font-medium text-[#12302A] hover:bg-[#12302A] hover:text-[#F4F0E8]"
              >
                View packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
