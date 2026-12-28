import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout, PolicySection } from "@/components/PolicyLayout";
import { BRAND, CONTACT_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important disclaimer regarding marketing results variance, external search and ad platforms, no guaranteed outcomes, and informational examples.",
  alternates: {
    canonical: "/disclaimer",
  },
};

const SECTIONS: PolicySection[] = [
  {
    id: "no-guaranteed-outcomes",
    heading: "No guaranteed rankings, traffic, or sales",
    body: (
      <p>
        Effective {BRAND.effectiveDate}, all services provided by {BRAND.name}{" "}
        involve professional marketing planning, technical work, copywriting,
        campaign setup, and ongoing optimization. Because search rankings,
        advertising auctions, buyer behaviour, offer pricing, and sales
        follow-up sit outside our sole control,{" "}
        <strong>
          we do not guarantee specific search engine rankings, traffic volume,
          cost-per-lead targets, or revenue outcomes.
        </strong>
      </p>
    ),
  },
  {
    id: "results-vary",
    heading: "Why marketing results vary",
    body: (
      <p>
        Marketing outcomes differ substantially from business to business. Market
        competition across India and the United States, product-market fit,
        seasonality, landing page readiness, historical domain trust, ad budgets,
        and internal sales response times all influence how quickly and reliably
        campaigns convert. Any strategy discussion or scope plan reflects our
        best professional judgement based on the context available at the time,
        never a promise of financial return.
      </p>
    ),
  },
  {
    id: "external-platforms",
    heading: "Third-party platforms and algorithm shifts",
    body: (
      <p>
        Search engines, social networks, and advertising platforms—including
        Google, Meta, and LinkedIn—update ranking systems, privacy rules, ad
        review policies, and bidding models continuously without prior notice.{" "}
        {BRAND.name} is not responsible for shifts in organic visibility, ad
        approval decisions, or cost fluctuations triggered by platform policy
        or algorithm updates.
      </p>
    ),
  },
  {
    id: "informational-examples",
    heading: "Editorial insights and illustrative examples",
    body: (
      <>
        <p>
          Articles published under{" "}
          <Link
            href="/insights"
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            Insights
          </Link>{" "}
          and sample audits—such as the fictional &ldquo;Example&rdquo; markup
          on our Home page—are provided purely for educational clarity and do
          not constitute legal, tax, or financial advice.
        </p>
        <p>
          If you have questions about how any policy applies to your engagement,
          write to{" "}
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="underline decoration-[#E4572E] underline-offset-4"
          >
            {CONTACT_CONFIG.email}
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      eyebrow="Legal Notice"
      title="Disclaimer"
      summary="Honest statement on why digital marketing outcomes vary across markets and why True Space Digital never guarantees rankings, traffic, or sales."
      sections={SECTIONS}
    />
  );
}
