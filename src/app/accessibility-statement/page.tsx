import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "True Space Digital's commitment to WCAG 2.1 Level AA web accessibility, keyboard navigation, contrast standards, and how to report access barriers.",
  alternates: {
    canonical: "/accessibility-statement",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "commitment",
    heading: "Our accessibility target (WCAG 2.1 AA)",
    body: (
      <p>
        Effective {BRAND.effectiveDate}, {BRAND.name} aims for{" "}
        {BRAND.domain} to conform to the Web Content Accessibility Guidelines
        (WCAG) 2.1 Level AA. We treat clarity and legibility as foundational
        parts of good digital design rather than an afterthought.
      </p>
    ),
  },
  {
    id: "measures-implemented",
    heading: "Accessibility measures on this site",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>High-contrast typography:</strong> pairing deep ink green
          (#12302A) with warm off-white (#F4F0E8) for body text, and using
          large bold ink text (#12302A) on signal orange (#E4572E) buttons so
          every control meets contrast thresholds.
        </li>
        <li>
          <strong>Keyboard navigation and skip links:</strong> clear focus
          outlines across both light and dark surfaces, semantic header/main/nav
          landmarks, and a &ldquo;Skip to main content&rdquo; link on every
          page.
        </li>
        <li>
          <strong>Clean HTML controls:</strong> native labels on form inputs,
          accessible disclosure toggles on FAQs, and ARIA dialog labeling on
          Cookie preferences with Escape-key dismissal.
        </li>
        <li>
          <strong>Reduced motion respect:</strong> honoring{" "}
          <code className="border border-[#12302A]/20 px-1.5 py-0.5 text-sm">
            prefers-reduced-motion
          </code>{" "}
          preferences across transitions.
        </li>
        <li>
          <strong>Mobile &amp; zoom resilience:</strong> single-column mobile
          layouts tested from narrow 360px screens upward without horizontal
          clipping or locked text scaling.
        </li>
      </ul>
    ),
  },
  {
    id: "feedback-and-support",
    heading: "Reporting barriers or requesting alternatives",
    body: (
      <p>
        If any page, form, or document on {BRAND.domain} is difficult to use
        with a screen reader, keyboard, or magnification tool—or if you need a
        proposal or policy in an alternate plain-text format—please email{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="font-semibold underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>{" "}
        or reach out via our{" "}
        <Link
          href="/contact"
          className="font-semibold underline decoration-[#E4572E] underline-offset-4"
        >
          Contact page
        </Link>{" "}
        and note the page URL so we can fix it promptly.
      </p>
    ),
  },
];

export default function AccessibilityStatementPage() {
  return (
    <PolicyLayout
      eyebrow="Accessibility"
      title="Accessibility Statement"
      summary="Our ongoing commitment to WCAG 2.1 Level AA usability on truespacedigital.com and how to flag any barrier directly to our team."
      sections={SECTIONS}
    />
  );
}
