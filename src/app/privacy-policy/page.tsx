import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How True Space Digital collects, uses, stores, and protects personal data under India's DPDP Act 2023 and Rules 2025, and California's CalOPPA.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "overview",
    heading: "Who we are and scope",
    body: (
      <>
        <p>
          This Privacy Policy explains how {BRAND.name} (&ldquo;we&rdquo;,
          &ldquo;our&rdquo;, &ldquo;us&rdquo;) handles personal data when you
          visit{" "}
          <span className="font-medium text-[#12302A]">{BRAND.domain}</span>,
          contact us by email or through our inquiry form, or work with us as a
          business client in India or the United States.
        </p>
        <p>
          This policy is effective {BRAND.effectiveDate} and is written to meet
          our obligations under India&apos;s Digital Personal Data Protection
          Act, 2023 (&ldquo;DPDP Act&rdquo;) and the Digital Personal Data
          Protection Rules, 2025 (&ldquo;DPDP Rules 2025&rdquo;), as well as the
          California Online Privacy Protection Act (&ldquo;CalOPPA&rdquo;).
        </p>
      </>
    ),
  },
  {
    id: "data-collected",
    heading: "Personal data we collect",
    body: (
      <>
        <p>We collect only the information needed to respond to you and run this website safely:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Contact and inquiry details:</strong> your name, work email
            address, business name, selected service or package, and the message
            you choose to send via our contact form or email to{" "}
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="underline decoration-[#E4572E] underline-offset-4"
            >
              {CONTACT_CONFIG.email}
            </a>
            .
          </li>
          <li>
            <strong>Consent records:</strong> your browser-stored cookie choice
            (whether analytics or marketing cookies were accepted or rejected).
          </li>
          <li>
            <strong>Technical and security data:</strong> IP address, request
            timestamps, and anti-spam verification signals used temporarily to
            protect the website and inquiry form against automated abuse.
          </li>
          <li>
            <strong>Optional analytics data:</strong> aggregate page view and
            navigation metrics collected only if you explicitly choose to allow
            Analytics cookies.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "purpose-and-consent",
    heading: "Purpose of use and consent",
    body: (
      <>
        <p>We use your personal data for clear, specific purposes:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Replying to your service inquiries, preparing quotes, scheduling
            video calls, and delivering agreed marketing work.
          </li>
          <li>
            Protecting our site and contact workflow from automated spam and
            abusive traffic.
          </li>
          <li>
            Meeting tax, invoicing, and legal recordkeeping obligations under
            applicable law.
          </li>
        </ul>
        <p>
          Under the DPDP Act 2023 and DPDP Rules 2025, where processing relies on
          your consent, consent is obtained freely, clearly, and affirmatively for
          specific purposes—such as submitting an inquiry or opting in to
          non-essential cookies. Non-essential analytics and marketing scripts do
          not load unless you opt in.
        </p>
      </>
    ),
  },
  {
    id: "service-providers",
    heading: "Sharing with service providers",
    body: (
      <>
        <p>
          We do not sell, rent, or trade your personal information. We share
          necessary operational data only with trusted service providers acting
          under our instructions:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Website hosting and infrastructure:</strong> Vercel and
            standard edge network providers that serve pages and protect
            availability.
          </li>
          <li>
            <strong>Email and inquiry routing:</strong> transactional email or
            webhook processors configured to deliver your contact submission to{" "}
            {CONTACT_CONFIG.email}.
          </li>
          <li>
            <strong>Optional consented analytics:</strong> loaded solely when you
            explicitly accept Analytics cookies.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "international-transfer",
    heading: "International data transfers",
    body: (
      <p>
        Because we operate online from India while serving businesses in India
        and the United States—and rely on global cloud hosting and email
        infrastructure—your inquiry data may be processed in India, the United
        States, or other jurisdictions where our hosting and delivery providers
        operate. Any cross-border transfer complies with applicable restrictions
        notified under India&apos;s DPDP framework and uses encrypted transport
        and vetted service providers.
      </p>
    ),
  },
  {
    id: "retention-and-security",
    heading: "Retention and security safeguards",
    body: (
      <>
        <p>
          We keep inquiry records only for as long as needed to handle your
          request, manage an active business relationship, or satisfy statutory
          accounting and tax requirements. Anti-spam rate-limit logs stay in
          short-lived server memory and expire automatically.
        </p>
        <p>
          We use HTTPS encryption in transit, server-side input validation,
          signed anti-spam verification tokens, and restricted access controls to
          guard against unauthorized access, alteration, or accidental loss.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    heading: "Your rights (India DPDP Act & California)",
    body: (
      <>
        <p>
          Depending on your location, including under India&apos;s DPDP Act 2023
          and DPDP Rules 2025, you have clear rights regarding your personal
          data:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Right to access:</strong> request confirmation of what
            personal data we hold about you and a summary of how it is used.
          </li>
          <li>
            <strong>Right to correction and updating:</strong> ask us to fix
            inaccurate, incomplete, or outdated details.
          </li>
          <li>
            <strong>Right to erasure:</strong> request deletion of personal data
            once the purpose for which it was collected no longer requires
            retention under law.
          </li>
          <li>
            <strong>Right to withdraw consent:</strong> withdraw cookie consent
            anytime via the &ldquo;Cookie preferences&rdquo; button in the site
            footer or on our{" "}
            <Link
              href="/cookie-policy"
              className="underline decoration-[#E4572E] underline-offset-4"
            >
              Cookie Policy
            </Link>{" "}
            page, or withdraw inquiry/marketing consent by emailing{" "}
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="underline decoration-[#E4572E] underline-offset-4"
            >
              {CONTACT_CONFIG.email}
            </a>
            .
          </li>
          <li>
            <strong>Right to nominate (DPDP Act):</strong> designate another
            person to exercise your data rights in the event of incapacity or
            death, as provided under Indian law.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "grievance-handling",
    heading: "Grievance handling",
    body: (
      <p>
        If you have a concern or complaint about how your personal data is
        processed, please email{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="font-semibold underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>{" "}
        with &ldquo;Privacy Grievance&rdquo; in the subject line or write via
        our{" "}
        <Link
          href="/contact"
          className="font-semibold underline decoration-[#E4572E] underline-offset-4"
        >
          Contact page
        </Link>
        . We acknowledge grievances promptly and work to resolve requests within
        the timelines prescribed under the DPDP Rules 2025 (and in all cases
        within 30 to 90 days depending on verification complexity).
      </p>
    ),
  },
  {
    id: "childrens-data",
    heading: "Children's data",
    body: (
      <p>
        Our website and digital marketing services are directed strictly toward
        businesses and working adults. We do not knowingly collect personal data
        from anyone under 18 years of age (or under 13 in US contexts) without
        verifiable parental or guardian consent as required by the DPDP Act 2023
        and DPDP Rules 2025. If you believe an underage individual submitted
        information to us, email{" "}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          className="underline decoration-[#E4572E] underline-offset-4"
        >
          {CONTACT_CONFIG.email}
        </a>{" "}
        and we will delete it promptly.
      </p>
    ),
  },
  {
    id: "do-not-track",
    heading: "CalOPPA Do Not Track disclosure",
    body: (
      <p>
        Under California&apos;s CalOPPA, we disclose how our site handles
        browser &ldquo;Do Not Track&rdquo; (DNT) signals: because there is no
        uniform technical standard across browsers for interpreting DNT headers,
        we do not alter essential site security operations on DNT headers alone.
        Instead, we protect every visitor by default—non-essential analytics and
        marketing tracking remain completely disabled unless and until you
        explicitly choose &ldquo;Accept all&rdquo; or enable them in Cookie
        preferences.
      </p>
    ),
  },
  {
    id: "policy-changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We may update this Privacy Policy when our practices or legal rules in
        India or the United States evolve. Whenever we update it, we revise the
        effective date shown at the top of this page and keep the full updated
        text publicly readable at{" "}
        <span className="font-medium">/privacy-policy</span>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      summary="Plain-language notice explaining what personal information True Space Digital collects, why we use it, and your rights under India's DPDP Act 2023, DPDP Rules 2025, and California's CalOPPA."
      sections={SECTIONS}
    />
  );
}
