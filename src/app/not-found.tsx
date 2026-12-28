import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="max-w-2xl border-t-2 border-[#12302A] pt-8">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E4572E]">
          <BrandMark variant="light" size={26} />
          <span>404 &middot; Page Not Found</span>
        </div>

        <h1 className="mt-5 font-serif text-[clamp(2.25rem,5vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#12302A]">
          This page isn&apos;t here.
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#12302A]/85">
          The link may have moved, or the address might have a typo. Use one of
          the paths below to get back to what you were looking for.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4"
          >
            Explore Services
          </Link>
          <Link
            href="/sitemap"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#12302A] underline underline-offset-4"
          >
            View HTML Sitemap
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#12302A] underline underline-offset-4"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
