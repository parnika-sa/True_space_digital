export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceSummary {
  index: string;
  title: string;
  slug: string;
  href: string;
  oneLineDescription: string;
}

export interface InsightPreview {
  index: string;
  title: string;
  slug: string;
  href: string;
  topic: string;
  readTime: string;
  summary: string;
}

export interface SitemapGroup {
  heading: string;
  description: string;
  links: {
    label: string;
    href: string;
    note: string;
  }[];
}

/**
 * Single configuration source for temporary and production contact details.
 * Phone numbers are shown in plain text only (never tel: links or schema).
 */
export const CONTACT_CONFIG = {
  email: "info@truespacedigital.com",
  indiaPhone: "+91 1234567890",
  usPhone: "+1 706 203 203",
} as const;

export const BRAND = {
  name: "True Space Digital",
  domain: "truespacedigital.com",
  defaultUrl: "https://truespacedigital.com",
  tagline: "Practical online marketing for businesses in India and the US.",
  description:
    "True Space Digital is a remote-first digital marketing agency delivering SEO, social media marketing, Google and Meta ads, content, email, and conversion websites online for businesses in India and the United States.",
  effectiveDate: "December 2026",
} as const;

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return BRAND.defaultUrl;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/faq" },
];

export const SERVICES_OVERVIEW: ServiceSummary[] = [
  {
    index: "01",
    title: "SEO",
    slug: "seo",
    href: "/services/seo",
    oneLineDescription:
      "Technical cleanup and buyer-intent pages so customers find you when they actively search.",
  },
  {
    index: "02",
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    href: "/services/social-media-marketing",
    oneLineDescription:
      "Steady, plain-spoken LinkedIn and Instagram presence that reflects how your business actually works.",
  },
  {
    index: "03",
    title: "Google and Meta Ads",
    slug: "google-and-meta-ads",
    href: "/services/google-and-meta-ads",
    oneLineDescription:
      "Structured paid search and paid social campaigns run inside ad accounts you own directly.",
  },
  {
    index: "04",
    title: "Content Marketing",
    slug: "content-marketing",
    href: "/services/content-marketing",
    oneLineDescription:
      "Honest guides, comparisons, and product breakdowns built from real buyer questions.",
  },
  {
    index: "05",
    title: "Email Marketing",
    slug: "email-marketing",
    href: "/services/email-marketing",
    oneLineDescription:
      "Welcome flows, lead follow-ups, and clean campaigns focused on repeat trust and deliverability.",
  },
  {
    index: "06",
    title: "Website Design and Landing Pages",
    slug: "website-design-and-landing-pages",
    href: "/services/website-design-and-landing-pages",
    oneLineDescription:
      "Fast, mobile-first pages designed so visitors immediately understand your offer and next step.",
  },
];

export const INSIGHTS_PREVIEWS: InsightPreview[] = [
  {
    index: "I",
    title: "Why Marketing Often Feels Busy Before It Works",
    slug: "why-marketing-feels-busy-without-working",
    href: "/insights/why-marketing-feels-busy-without-working",
    topic: "Strategy",
    readTime: "4 min read",
    summary:
      "How to tell productive early groundwork apart from wasted activity—and which signals actually matter in the first ninety days.",
  },
  {
    index: "II",
    title: "Marketing Across India and the US Without Losing Your Voice",
    slug: "selling-across-india-and-the-us-without-losing-your-voice",
    href: "/insights/selling-across-india-and-the-us-without-losing-your-voice",
    topic: "Cross-Border",
    readTime: "5 min read",
    summary:
      "Search phrasing, buyer expectations, pricing framing, and landing page details that change between Indian and US buyers.",
  },
  {
    index: "III",
    title: "Fix the Landing Page Before You Raise the Ad Budget",
    slug: "landing-page-clarity-before-more-ad-spend",
    href: "/insights/landing-page-clarity-before-more-ad-spend",
    topic: "Conversion",
    readTime: "4 min read",
    summary:
      "Why increasing paid spend onto an unclear offer compounds wasted clicks—and five plain checks to run before adjusting bids.",
  },
];

export const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    heading: "Core Pages",
    description: "Our letter, approach, package structures, answers, and direct contact details.",
    links: [
      {
        label: "Home",
        href: "/",
        note: "Our note to small teams, sample marked-up audit, services list, and online delivery steps.",
      },
      {
        label: "About Us",
        href: "/about",
        note: "How our remote team works from India across Indian and US markets.",
      },
      {
        label: "How We Work",
        href: "/how-we-work",
        note: "Online delivery flow from enquiry and video call through written plan, work, and monthly report.",
      },
      {
        label: "Pricing",
        href: "/pricing",
        note: "Three structured packages with Request a quote options and no published figures.",
      },
      {
        label: "FAQ",
        href: "/faq",
        note: "Common questions on working together online, account ownership, and billing.",
      },
      {
        label: "Contact",
        href: "/contact",
        note: "Direct email, temporary regional numbers, and our validated inquiry form.",
      },
    ],
  },
  {
    heading: "Services",
    description: "Overview plus six dedicated discipline pages delivered online.",
    links: [
      {
        label: "Services Overview",
        href: "/services",
        note: "All six services plus guidance on where to start first.",
      },
      {
        label: "SEO",
        href: "/services/seo",
        note: "Technical SEO, buyer-intent pages, and Search Console reporting.",
      },
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing",
        note: "Editorial social calendars and grounded brand voice.",
      },
      {
        label: "Google and Meta Ads",
        href: "/services/google-and-meta-ads",
        note: "Search and paid social campaigns run in accounts you own.",
      },
      {
        label: "Content Marketing",
        href: "/services/content-marketing",
        note: "Long-form guides, comparisons, and practical buyer resources.",
      },
      {
        label: "Email Marketing",
        href: "/services/email-marketing",
        note: "Lifecycle email sequences, deliverability hygiene, and campaigns.",
      },
      {
        label: "Website Design and Landing Pages",
        href: "/services/website-design-and-landing-pages",
        note: "Fast, accessible, mobile-first websites and conversion pages.",
      },
    ],
  },
  {
    heading: "Insights",
    description: "Three long-form articles on clarity, cross-border nuance, and conversion.",
    links: [
      {
        label: "Insights Listing",
        href: "/insights",
        note: "All published articles from the True Space Digital team.",
      },
      {
        label: "Why Marketing Often Feels Busy Before It Works",
        href: "/insights/why-marketing-feels-busy-without-working",
        note: "Separating productive groundwork from empty activity.",
      },
      {
        label: "Marketing Across India and the US Without Losing Your Voice",
        href: "/insights/selling-across-india-and-the-us-without-losing-your-voice",
        note: "Adjusting pages and search habits across Indian and US buyers.",
      },
      {
        label: "Fix the Landing Page Before You Raise the Ad Budget",
        href: "/insights/landing-page-clarity-before-more-ad-spend",
        note: "Five message and speed checks before scaling paid clicks.",
      },
    ],
  },
  {
    heading: "Policies & Directory",
    description: "Plain-English legal, privacy, cookie, refund, disclaimer, and accessibility notices effective December 2026.",
    links: [
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
        note: "India DPDP Act 2023 & Rules 2025, California CalOPPA, consent, rights, and grievance notice.",
      },
      {
        label: "Cookie Policy",
        href: "/cookie-policy",
        note: "Essential, analytics, and marketing cookie controls.",
      },
      {
        label: "Terms of Service",
        href: "/terms-of-service",
        note: "Scope, payments, ad platforms, IP, liability, and governing law of India.",
      },
      {
        label: "Refund and Cancellation Policy",
        href: "/refund-and-cancellation-policy",
        note: "Completed work, refundable unused advances, non-refundable ad spend, 15 days' notice.",
      },
      {
        label: "Disclaimer",
        href: "/disclaimer",
        note: "Results vary and no outcomes are guaranteed.",
      },
      {
        label: "Accessibility Statement",
        href: "/accessibility-statement",
        note: "WCAG 2.1 AA commitment and feedback channel.",
      },
      {
        label: "HTML Sitemap",
        href: "/sitemap",
        note: "Human-readable index of all pages on truespacedigital.com.",
      },
    ],
  },
];
