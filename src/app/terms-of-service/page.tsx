import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing online digital marketing engagements, proposals, payments, client duties, third-party ad platforms, IP, and Indian governing law.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "scope",
    heading: "Scope of services",
    body: (
      <p>
        Effective {BRAND.effectiveDate}, these Terms of Service govern your
        use of {BRAND.domain} and all online digital marketing services
        provided by {BRAND.name}—including SEO, Social Media Marketing, Google
        and Meta Ads, Content Marketing, Email Marketing, and Website Design and
        Landing Pages. Specific deliverables, timelines, and fees for any client
        engagement are defined in a written proposal or statement of work agreed
        between you and {BRAND.name}.
      </p>
    ),
  },
  {
    id: "proposals-and-payments",
    heading: "Proposals, fees, and payments",
    body: (
      <>
        <p>
          Written proposals remain valid for the period stated on the proposal
          (or 14 days if unspecified). Work begins once both parties agree in
          writing and the initial advance invoice is settled.
        </p>
        <p>
          Invoices for clients in India are issued in INR with applicable tax
          details; invoices for clients in the United States are issued in USD.
          Payment milestones, due dates, refunds, and cancellation rules follow
          our{" "}
          <Link
            href="/refund-and-cancellation-policy"
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            Refund and Cancellation Policy
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: "client-duties",
    heading: "Client responsibilities",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Provide accurate information about your products, services, claims,
          and regional compliance rules before campaigns or pages go live.
        </li>
        <li>
          Grant timely collaborator access to required analytics, Search
          Console, CMS, email, or advertising accounts held under your business
          name.
        </li>
        <li>
          Review and confirm factual accuracy of copy, pricing claims, and
          offers within reasonable timelines so weekly sprints keep moving.
        </li>
        <li>
          Ensure your advertised products, privacy practices, and customer claims
          comply with laws applicable in India, the United States, or wherever
          you sell.
        </li>
      </ul>
    ),
  },
  {
    id: "third-party-platforms",
    heading: "Third-party ad platforms and tools",
    body: (
      <>
        <p>
          Paid search, paid social, search engines, hosting providers, and email
          platforms (such as Google, Meta, LinkedIn, ESPs, and domain registrars)
          operate under their own terms and moderation policies. We cannot
          override platform policy changes, account verification holds, or
          algorithm shifts outside our control.
        </p>
        <p>
          Media spend on advertising platforms is billed directly by those
          platforms to your own payment method and is separate from our agency
          fees.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    body: (
      <p>
        Upon full settlement of applicable fees, bespoke deliverables created
        specifically for you—including final ad copy, website copy, custom
        page layouts, and articles—become your property. You also retain full
        ownership of your existing trademarks, product photography, domains, ad
        accounts, and customer lists. We retain rights only to general internal
        checklists, reusable non-client utilities, and pre-existing frameworks.
      </p>
    ),
  },
  {
    id: "confidentiality",
    heading: "Confidentiality",
    body: (
      <p>
        Both parties agree to treat non-public business data—including ad
        account metrics, customer lists, pricing strategy, unreleased offers,
        and credentials—as strictly confidential, using it only to perform
        agreed work or comply with legal process.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: (
      <>
        <p>
          As stated in our{" "}
          <Link
            href="/disclaimer"
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            Disclaimer
          </Link>
          , we commit to diligent online marketing execution rather than
          guaranteed rankings, traffic volume, or sales totals.
        </p>
        <p>
          To the fullest extent permitted by applicable law, {BRAND.name}&apos;s
          aggregate liability for any claim arising out of an engagement shall
          not exceed the agency fees actually paid by you to us for the
          relevant service during the thirty (30) days preceding the claim.
          Neither party is liable for indirect, incidental, or consequential
          losses, lost profits, or third-party platform interruptions.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    heading: "Termination",
    body: (
      <p>
        Either party may terminate an ongoing monthly engagement by providing 15
        days&apos; written notice by email to{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>{" "}
        or via our contact form. Upon termination, work completed up to the
        effective end date is settled and any unused advance balance is handled
        in accordance with our Refund and Cancellation Policy.
      </p>
    ),
  },
  {
    id: "governing-law",
    heading: "Governing law",
    body: (
      <p>
        These Terms of Service and any dispute arising under them are governed
        by and construed in accordance with the laws of India, without regard to
        conflict-of-law principles. Courts in India having appropriate
        territorial jurisdiction shall have jurisdiction over unresolved
        disputes after good-faith attempts at direct resolution.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Terms"
      title="Terms of Service"
      summary="Plain-English terms covering online marketing engagements, proposals, client responsibilities, third-party platforms, IP ownership, and Indian governing law."
      sections={SECTIONS}
    />
  );
}
