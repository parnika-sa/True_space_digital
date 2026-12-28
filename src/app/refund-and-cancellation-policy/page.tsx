import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description:
    "Clear rules on advance retainers, completed work, refundable unused balances, platform ad spend, and 15 days' written cancellation notice at True Space Digital.",
  alternates: {
    canonical: "/refund-and-cancellation-policy",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "overview",
    heading: "Plain summary",
    body: (
      <p>
        Effective {BRAND.effectiveDate}, our cancellation and refund terms aim
        to stay fair to both sides: you pay for work that has genuinely been
        completed, unused advance retainers are refundable, and monthly plans
        never trap you in rigid annual lock-ins.
      </p>
    ),
  },
  {
    id: "monthly-cancellation",
    heading: "Cancelling monthly plans (15 days' written notice)",
    body: (
      <>
        <p>
          Ongoing monthly marketing engagements require at least{" "}
          <strong>15 days&apos; written notice</strong> prior to your desired
          cancellation date.
        </p>
        <p>
          Written notice must be sent by email to{" "}
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="font-semibold underline decoration-[#E4572E] underline-offset-4"
          >
            {CONTACT_CONFIG.email}
          </a>{" "}
          or submitted through our{" "}
          <Link
            href="/contact"
            className="font-semibold underline decoration-[#E4572E] underline-offset-4"
          >
            Contact page
          </Link>{" "}
          from an authorized business representative. We confirm receipt in
          writing and wind down scheduled sprint tasks cleanly through the end
          of the 15-day notice period.
        </p>
      </>
    ),
  },
  {
    id: "advance-and-unused-amounts",
    heading: "Advance payments and unused balances",
    body: (
      <>
        <p>
          Where an engagement or project begins with an advance retainer or
          deposit, that advance covers discovery audits, planning, setup, and
          execution work carried out by our team.
        </p>
        <p>
          If you cancel before the end of a prepaid period or project phase, we
          calculate the work already completed up to the cancellation date and
          deliver all completed work files, audits, and drafts to you.{" "}
          <strong>Any unused portion of the advance is refundable</strong> and
          will be returned using the original payment channel where practicable,
          net of non-recoverable payment gateway or currency transfer charges if
          any apply.
        </p>
      </>
    ),
  },
  {
    id: "ad-spend",
    heading: "Third-party ad spend is non-refundable through us",
    body: (
      <p>
        Advertising budgets paid directly to third-party platforms such as Google
        Ads, Meta Ads, or LinkedIn—or subscription fees paid directly to email,
        hosting, or software providers—are billed by those platforms under your
        own account.{" "}
        <strong>
          Ad spend paid to third-party platforms is non-refundable through{" "}
          {BRAND.name}.
        </strong>{" "}
        Any platform credit or billing adjustment must be handled directly with
        the relevant platform according to its terms.
      </p>
    ),
  },
  {
    id: "how-to-request",
    heading: "Requesting a cancellation or refund review",
    body: (
      <p>
        To request a cancellation or raise an invoicing question, write to{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="font-semibold underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>{" "}
        with your business name and invoice reference, or message us via{" "}
        <Link
          href="/contact"
          className="underline decoration-[#E4572E] underline-offset-4"
        >
          /contact
        </Link>
        . Approved refunds of unused balances are processed promptly within 10
        business days.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Commercial Policy"
      title="Refund and Cancellation Policy"
      summary="How advance retainers, completed work, unused balances, third-party ad spend, and 15-day written cancellation notices work at True Space Digital."
      sections={SECTIONS}
    />
  );
}
