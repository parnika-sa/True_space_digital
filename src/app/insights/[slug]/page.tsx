import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, INSIGHT_ARTICLES } from "@/lib/insights-data";

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Article Not Found",
    };
  }
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: article.href,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const currentIdx = INSIGHT_ARTICLES.findIndex((a) => a.slug === article.slug);
  const nextArticle =
    INSIGHT_ARTICLES[(currentIdx + 1) % INSIGHT_ARTICLES.length];

  return (
    <article>
      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/insights"
                  className="hover:underline underline-offset-4"
                >
                  Insights
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#12302A]">
                Note {article.index}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="border-t-2 border-[#12302A] pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/75">
                <p className="text-[#E4572E]">{article.topic}</p>
                <p className="mt-2">{article.publishedLabel}</p>
                <p className="mt-1">{article.readTime}</p>
              </div>
            </div>

            <div className="lg:col-span-9">
              <h1 className="max-w-3xl font-serif text-[clamp(2.15rem,4.6vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#12302A]">
                {article.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#12302A]/85">
                {article.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#12302A]/18">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24 space-y-4 border-t border-[#12302A]/20 pt-4 text-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12302A]/70">
                  Written by
                </p>
                <p className="font-medium text-[#12302A]">
                  The True Space Digital team
                </p>
                <Link
                  href={article.relatedService.href}
                  className="inline-block font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4"
                >
                  {article.relatedService.label} &rarr;
                </Link>
              </div>
            </div>

            <div className="max-w-[65ch] space-y-12 lg:col-span-9">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-2xl font-medium leading-snug text-[#12302A] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-5 text-base leading-[1.78] text-[#12302A]/90 sm:text-[17px]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="border-t border-[#12302A]/20 pt-8">
                <p className="font-serif text-lg italic text-[#12302A]">
                  — The True Space Digital team
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[52px] items-center justify-center bg-[#E4572E] px-6 py-3.5 text-[19px] font-semibold leading-none text-[#12302A] transition-colors hover:bg-[#d34b24]"
                  >
                    Tell us what you&apos;re stuck on
                  </Link>
                  <Link
                    href={article.relatedService.href}
                    className="text-sm font-semibold text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
                  >
                    {article.relatedService.label} &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link
              href="/insights"
              className="font-medium text-[#12302A] underline underline-offset-4 hover:text-[#E4572E]"
            >
              &larr; All Insights
            </Link>
            <Link
              href={nextArticle.href}
              className="font-semibold text-[#12302A] underline decoration-[#E4572E] decoration-2 underline-offset-4 hover:text-[#12302A]/80"
            >
              Next article: {nextArticle.title} &rarr;
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
