import React from "react";
import Link from "next/link";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export interface PolicySection {
  id: string;
  heading: string;
  body: React.ReactNode;
}

export function PolicyLayout({
  eyebrow,
  title,
  summary,
  sections,
  extraBeforeSections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sections: PolicySection[];
  extraBeforeSections?: React.ReactNode;
}) {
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
              <span>{eyebrow}</span>
            </span>
            <span>Effective {BRAND.effectiveDate}</span>
          </div>

          <div className="mt-8 max-w-3xl">
            <h1 className="font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#12302A]">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#12302A]/85">
              {summary}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="space-y-8 border-t-2 border-[#12302A] pt-5 lg:sticky lg:top-24">
                <nav aria-label="Policy sections">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                    Sections
                  </p>
                  <ul className="mt-3 divide-y divide-[#12302A]/14 border-y border-[#12302A]/14">
                    {sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex min-h-[42px] items-baseline gap-2.5 py-2.5 text-sm font-medium text-[#12302A]/85 hover:text-[#12302A]"
                        >
                          <span className="tabular-index text-xs font-semibold text-[#E4572E]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="border border-[#12302A]/25 p-5 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                    Policy Contact
                  </p>
                  <p className="mt-2 font-medium text-[#12302A]">
                    {BRAND.name}
                  </p>
                  <p className="mt-1">
                    Email:{" "}
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="font-semibold text-[#12302A] underline decoration-[#E4572E] underline-offset-4"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </p>
                  <p className="tabular-index mt-1 text-[#12302A]/82">
                    India: {CONTACT_CONFIG.indiaPhone}
                  </p>
                  <p className="tabular-index mt-0.5 text-[#12302A]/82">
                    US: {CONTACT_CONFIG.usPhone}
                  </p>
                  <p className="mt-3">
                    <Link
                      href="/contact"
                      className="font-semibold text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
                    >
                      Use our contact form &rarr;
                    </Link>
                  </p>
                </div>
              </div>
            </aside>

            <div className="max-w-[68ch] space-y-12 lg:col-span-8">
              {extraBeforeSections}

              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-[#12302A]/16 pb-10 last:border-b-0"
                >
                  <p className="tabular-index text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
                    Section {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#12302A]/88">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
