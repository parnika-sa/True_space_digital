import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHT_ARTICLES } from "@/lib/insights-data";

export const metadata: Metadata = {
  title: "Insights — Practical Notes on Search, Spend & Clarity",
  description:
    "Short, plain-English articles from True Space Digital on cross-border marketing in India and the US, conversion clarity, and separating groundwork from busywork.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsListingPage() {
  return (
    <>
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/18 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E4572E]"
              />
              <span>Insights</span>
            </span>
            <span>Three Field Notes · Plain English</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
                Practical writing on marketing clarity, search, and conversion.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-[#12302A]/85">
                Three full essays written by our team—no hype, no recycled
                templates, and no fabricated numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="divide-y divide-[#12302A]/20 border-y border-[#12302A]/20">
            {INSIGHT_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                    Note {article.index} &middot; {article.topic}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#12302A]/75">
                    {article.publishedLabel} &middot; {article.readTime}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-serif text-2xl font-medium leading-snug text-[#12302A] sm:text-3xl">
                    <Link
                      href={article.href}
                      className="hover:underline hover:decoration-[#E4572E] hover:underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#12302A]/85">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-start lg:col-span-3 lg:justify-end">
                  <Link
                    href={article.href}
                    className="inline-flex min-h-[44px] items-center border border-[#12302A] px-5 py-2.5 text-sm font-semibold text-[#12302A] transition-colors hover:bg-[#12302A] hover:text-[#F4F0E8]"
                  >
                    Read full article &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                Want our eyes on your actual website or ad account?
              </h2>
              <p className="mt-2 text-base text-[#12302A]/85">
                Tell us what feels unclear right now and we will respond directly.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
            >
              Tell us what you&apos;re stuck on
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
