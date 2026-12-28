import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { OpenCookiePreferencesButton } from "@/components/OpenCookiePreferencesButton";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How True Space Digital uses essential storage and optional analytics or marketing cookies, and how you can accept, reject, or change choices anytime.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "how-consent-works",
    heading: "How consent works on this website",
    body: (
      <>
        <p>
          Effective {BRAND.effectiveDate}, {BRAND.name} operates a strict
          opt-in model for non-essential tracking. When you first arrive on{" "}
          {BRAND.domain}, analytics and marketing cookies are off by default.
        </p>
        <p>
          Our consent notice gives you an immediate, equal-weight{" "}
          <strong>Reject non-essential</strong> button right beside{" "}
          <strong>Accept all</strong>, plus a <strong>Manage choices</strong>{" "}
          panel if you prefer to allow one category without the other.
        </p>
      </>
    ),
  },
  {
    id: "essential",
    heading: "Essential cookies and browser storage",
    body: (
      <p>
        Essential storage is strictly necessary for the site to operate safely.
        We store your saved consent preference locally under key{" "}
        <code className="border border-[#12302A]/20 px-1.5 py-0.5 text-sm">
          tsd_cookie_consent_v1
        </code>{" "}
        so the site remembers whether you accepted or rejected non-essential
        categories, and we use anti-spam verification tokens during contact
        submissions. Essential functions do not profile visitors across other
        sites and remain active.
      </p>
    ),
  },
  {
    id: "analytics",
    heading: "Analytics cookies (opt-in only)",
    body: (
      <p>
        Analytics scripts help us understand aggregate page visits, which
        services readers explore, and whether articles are clear. When analytics
        measurement is configured, these scripts load only after you explicitly
        select <strong>Accept all</strong> or toggle <strong>Analytics</strong>{" "}
        on in Cookie preferences. If you click Reject non-essential, no
        analytics scripts are loaded into your browser.
      </p>
    ),
  },
  {
    id: "marketing",
    heading: "Marketing cookies (opt-in only)",
    body: (
      <p>
        Marketing cookies are reserved for measuring paid campaign visits if
        advertising measurement pixels are ever added. Like analytics, they stay
        completely blocked until you explicitly opt in. We do not sell cookie
        identifiers to third-party brokers.
      </p>
    ),
  },
  {
    id: "change-choice",
    heading: "How to change or withdraw your choice",
    body: (
      <>
        <p>
          You can update or withdraw your consent at any moment in two ways:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Click the <strong>Cookie preferences</strong> button above on this
            page or in the footer of every page on the site.
          </li>
          <li>
            Clear browser site storage and cookies in your browser settings,
            which resets your preference immediately.
          </li>
        </ul>
        <p>
          Questions about cookies or consent can be directed anytime to{" "}
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            {CONTACT_CONFIG.email}
          </a>{" "}
          or via our{" "}
          <Link
            href="/contact"
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            Contact page
          </Link>
          .
        </p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Privacy"
      title="Cookie Policy"
      summary="Clear explanation of essential, analytics, and marketing storage on truespacedigital.com. Non-essential cookies remain off unless you opt in."
      extraBeforeSections={<OpenCookiePreferencesButton />}
      sections={SECTIONS}
    />
  );
}
