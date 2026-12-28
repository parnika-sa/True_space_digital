import React from "react";
import Link from "next/link";
import { ServiceDetail, ServiceFaqItem, SERVICES_DETAIL } from "@/lib/services-data";

export function ServiceBreadcrumb({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-[#12302A] hover:underline underline-offset-4">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/services" className="hover:text-[#12302A] hover:underline underline-offset-4">
            Services
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-[#12302A]">
          {title}
        </li>
      </ol>
    </nav>
  );
}

export function ServiceFaqBlock({
  faqs,
  sectionNumber = "06",
  layout = "list",
}: {
  faqs: [ServiceFaqItem, ServiceFaqItem, ServiceFaqItem, ServiceFaqItem];
  sectionNumber?: string;
  layout?: "list" | "split";
}) {
  return (
    <section className="border-t border-[#12302A]/18">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div
          className={
            layout === "split"
              ? "grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
              : ""
          }
        >
          <div className={layout === "split" ? "lg:col-span-4" : "max-w-2xl"}>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
              <span className="tabular-index">{sectionNumber}</span>
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#E4572E]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-[#12302A]">
              Common questions on scope and expectations.
            </h2>
          </div>

          <div
            className={
              layout === "split"
                ? "divide-y divide-[#12302A]/18 border-y border-[#12302A]/18 lg:col-span-8"
                : "mt-10 grid grid-cols-1 gap-x-12 border-t border-[#12302A]/18 md:grid-cols-2"
            }
          >
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className={
                  layout === "split"
                    ? "group py-5"
                    : "group border-b border-[#12302A]/18 py-6"
                }
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left font-serif text-xl font-medium leading-snug text-[#12302A] [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-3">
                    <span className="tabular-index font-sans text-xs font-semibold tracking-[0.12em] text-[#12302A]/65">
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 font-sans text-lg font-medium text-[#12302A] transition-transform duration-200 group-open:rotate-45 motion-reduce:transform-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-7 text-[15px] leading-relaxed text-[#12302A]/85">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceQuoteFooter({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const currentIndex = SERVICES_DETAIL.findIndex((s) => s.slug === currentSlug);
  const current: ServiceDetail =
    SERVICES_DETAIL[currentIndex] ?? SERVICES_DETAIL[0];
  const next: ServiceDetail =
    SERVICES_DETAIL[(currentIndex + 1) % SERVICES_DETAIL.length];

  return (
    <section className="border-t border-[#12302A]/18">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="border border-[#12302A] border-l-4 border-l-[#E4572E] p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
                Next Step &middot; {current.title}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.14] text-[#12302A]">
                Want a straightforward scope for {current.title}?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#12302A]/85">
                All services are delivered online across India and the United
                States. Share your website URL, target market, and what you want
                to improve—we will respond with an honest look at fit and
                recommended starting steps.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <Link
                href={`/contact?service=${encodeURIComponent(current.slug)}`}
                className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-7 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
              >
                Request a quote
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
              >
                View package structures
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#12302A]/18 pt-6 text-sm">
          <Link
            href="/services"
            className="font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
          >
            &larr; All services
          </Link>
          <Link
            href={next.href}
            className="font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#12302A]/80"
          >
            Next discipline: {next.index} {next.title} &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
