import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITEMAP_GROUPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description: `Complete directory of all public pages, services, insights, and policy documents on ${BRAND.name}.`,
  alternates: {
    canonical: "/sitemap",
  },
};

export default function HtmlSitemapPage() {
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
              <span>HTML Sitemap</span>
            </span>
            <span>{BRAND.domain}</span>
          </div>

          <div className="mt-8 max-w-3xl">
            <h1 className="font-serif text-[clamp(2.25rem,4.8vw,4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#12302A]">
              Site Directory
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#12302A]/85">
              Every public page, service guide, article, and policy document on{" "}
              {BRAND.name}, organized in one place. For search crawlers,{" "}
              <a
                href="/sitemap.xml"
                className="font-medium underline decoration-[#E4572E] underline-offset-4"
              >
                sitemap.xml
              </a>{" "}
              is also published at the root.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
          <div className="space-y-14">
            {SITEMAP_GROUPS.map((group) => (
              <div
                key={group.heading}
                className="grid grid-cols-1 gap-8 border-t border-[#12302A]/20 pt-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h2 className="font-serif text-2xl font-medium text-[#12302A] sm:text-3xl">
                    {group.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#12302A]/80">
                    {group.description}
                  </p>
                </div>

                <ul className="divide-y divide-[#12302A]/16 border-y border-[#12302A]/16 lg:col-span-8">
                  {group.links.map((item) => (
                    <li
                      key={item.href}
                      className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <div className="sm:col-span-5">
                        <Link
                          href={item.href}
                          className="font-serif text-lg font-medium text-[#12302A] underline decoration-[#E4572E]/70 underline-offset-4 hover:decoration-[#E4572E] hover:decoration-2"
                        >
                          {item.label}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#12302A]/65">
                          {item.href}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[#12302A]/82 sm:col-span-7">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
