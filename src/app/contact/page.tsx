import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Start a Conversation",
  description:
    "Write to True Space Digital about SEO, paid ads, content, social media, email marketing, or conversion landing pages across India and the United States.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12302A]/18 pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/80">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E4572E]"
              />
              <span>Contact</span>
            </span>
            <span>Online Inquiries · India &amp; US</span>
          </div>

          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#12302A]">
              Tell us what you&apos;re stuck on.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#12302A]/85">
              All work starts with a plain conversation—an inquiry note, a short
              online video call if there is a mutual fit, and a clear written
              plan before any retainer begins.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Expectations & Contact Details */}
            <aside className="space-y-8 lg:col-span-5">
              <div className="border-t-2 border-[#12302A] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                  Direct Contact Details
                </p>
                <dl className="mt-4 divide-y divide-[#12302A]/16 border-y border-[#12302A]/16 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="text-base font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      India
                    </dt>
                    <dd className="tabular-index mt-1 text-base font-medium text-[#12302A]">
                      {CONTACT_CONFIG.indiaPhone}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#12302A]/65">
                      United States
                    </dt>
                    <dd className="tabular-index mt-1 text-base font-medium text-[#12302A]">
                      {CONTACT_CONFIG.usPhone}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-medium text-[#12302A]">
                  What happens after you write in
                </h2>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#12302A]/85">
                  <li>
                    <strong className="font-semibold text-[#12302A]">
                      1. We read your note:
                    </strong>{" "}
                    We review your message and take a quick look at your current
                    website before replying.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#12302A]">
                      2. Honest fit check:
                    </strong>{" "}
                    If we think a quick fix helps more than an ongoing retainer,
                    we will tell you plainly by email.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#12302A]">
                      3. Video call &amp; written plan:
                    </strong>{" "}
                    If it makes sense to explore working together, we schedule a
                    short video call across IST or US morning hours and follow up
                    with a written plan.
                  </li>
                </ol>
              </div>

              <div className="border-t border-[#12302A]/18 pt-6 text-sm text-[#12302A]/80">
                <p>
                  Looking for cancellations or privacy notices? Review our{" "}
                  <Link
                    href="/refund-and-cancellation-policy"
                    className="font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
                  >
                    Refund and Cancellation Policy
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </aside>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-[#12302A] p-8 text-sm text-[#12302A]">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
