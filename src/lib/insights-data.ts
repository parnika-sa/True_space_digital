export interface InsightArticle {
  index: string;
  slug: string;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  topic: string;
  publishedLabel: string;
  readTime: string;
  summary: string;
  relatedService: {
    label: string;
    href: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    index: "I",
    slug: "why-marketing-feels-busy-without-working",
    href: "/insights/why-marketing-feels-busy-without-working",
    title: "Why Marketing Often Feels Busy Before It Works",
    metaTitle: "Why Marketing Often Feels Busy Before It Works",
    metaDescription:
      "How small teams separate meaningful early groundwork from wasted marketing motion—and which signals to check during the first ninety days.",
    topic: "Strategy",
    publishedLabel: "December 2026",
    readTime: "4 min read",
    summary:
      "How to tell productive early groundwork apart from wasted activity—and which signals actually matter in the first ninety days.",
    relatedService: {
      label: "Explore how we structure engagements",
      href: "/how-we-work",
    },
    sections: [
      {
        heading: "Motion and traction look identical on a calendar",
        paragraphs: [
          "Every week inside a growing business, marketing tasks get checked off. Someone publishes three social posts, approves a fresh batch of display ads, asks a writer for two blog articles, and forwards a monthly report with charts sloping upward. On the surface, the operation looks active and disciplined.",
          "Yet when a founder sits down to review new customer inquiries, the connection between that weekly effort and actual revenue often feels foggy. Leads arrive mostly from referrals or repeat clients, while the channels absorbing budget produce clicks, likes, and vague newsletter signups that never turn into conversations.",
          "This gap rarely happens because a business picked the wrong software tool or missed an algorithm trend. More often, it happens because activity began before anyone defined what each channel was meant to accomplish and how a stranger moves from noticing your business to trusting it enough to write in.",
        ],
      },
      {
        heading: "Why early campaigns stall quietly",
        paragraphs: [
          "Most wasted marketing happens in the handoff between channels rather than inside a single ad platform. A Google Search campaign might attract exactly the right buyer searching for a B2B vendor, only to send them to a cluttered homepage filled with broad slogans instead of a page explaining scope, timelines, and fit.",
          "The same pattern shows up in search and content programmes. A company publishes articles aimed at general definitions anyone could look up on Wikipedia, while core service pages stay buried in poor site navigation without clear titles, internal links, or a visible contact path. Search traffic ticks upward slowly, yet commercial inquiries stay flat because readers never found an answer relevant to buying.",
          "When reporting stops at platform metrics—impressions, reach, total clicks, or follower count—teams keep pouring energy into steps that look active while the actual leak stays untouched.",
        ],
      },
      {
        heading: "Separating groundwork from busywork in the first ninety days",
        paragraphs: [
          "Productive marketing almost always goes through a quiet preparation phase before numbers move meaningfully. The difference between genuine groundwork and empty busywork comes down to whether each task removes a specific point of friction.",
          "Fixing slow mobile page rendering, verifying that inquiry forms fire clean conversion events, rewriting an unclear headline, or trimming irrelevant search terms from a Google Ads campaign does not produce glamorous screenshots right away. Those tasks do, however, change the quality of every click arriving afterward.",
          "By contrast, busywork tries to compensate for weak fundamentals with higher volume: posting daily without a distinct point of view, testing twenty ad visuals before checking why the landing page loses readers, or publishing weekly articles without checking if buyers ever search those terms.",
        ],
      },
      {
        heading: "Four signals worth watching instead",
        paragraphs: [
          "First, watch search query quality rather than raw click totals. Inside Google Search Console and paid search reports, read the exact phrases triggering your pages. Seeing steady impressions and clicks on specific commercial or problem-aware queries is a far healthier early signal than ten thousand impressions on broad educational words.",
          "Second, watch where visitors go second. In analytics, look at whether people arriving on an article or landing page move onward to your pricing structure, service details, or contact form. If almost every visitor exits from the entry page without scrolling or clicking through, the message or layout needs attention before budget grows.",
          "Third, listen to inquiry quality, not just form volume. Ask whoever handles initial calls or emails whether new prospects already understand what you offer when they reach out. Clear marketing lowers confusion before the first video call ever starts.",
          "Fourth, keep the scope narrow enough that cause and effect stay legible. Launching four channels simultaneously on a modest budget makes it nearly impossible to know what moved the needle. Fixing your core landing page and one primary acquisition channel first gives you clean feedback you can trust, build on, and explain plainly at month-end.",
        ],
      },
    ],
  },
  {
    index: "II",
    slug: "selling-across-india-and-the-us-without-losing-your-voice",
    href: "/insights/selling-across-india-and-the-us-without-losing-your-voice",
    title: "Marketing Across India and the US Without Losing Your Voice",
    metaTitle: "Marketing Across India & the US Without Losing Your Voice",
    metaDescription:
      "Practical adjustments in search language, landing page framing, pricing cues, and remote execution when serving customers in India and the United States.",
    topic: "Cross-Border",
    publishedLabel: "December 2026",
    readTime: "5 min read",
    summary:
      "Search phrasing, buyer expectations, pricing framing, and landing page details that change between Indian and US buyers.",
    relatedService: {
      label: "See our SEO & market positioning approach",
      href: "/services/seo",
    },
    sections: [
      {
        heading: "One English language, two very different buyer contexts",
        paragraphs: [
          "Businesses serving both India and the United States often assume a single English website and one campaign deck can cover both countries effortlessly. On paper, both markets read English comfortably and use the same search engines and social networks. In practice, buyers in Mumbai or Bengaluru evaluate offers very differently from buyers in Austin, Chicago, or New York.",
          "When marketing ignores those differences, copy ends up awkward for everyone. US visitors hesitate when pages mix unfamiliar local abbreviations, currency formatting, or vague service guarantees, while Indian buyers bounce when pricing structures, delivery logistics, or support hours feel written purely for an overseas audience.",
          "Serving both markets well does not require inventing two completely different brand personalities. It means keeping one honest voice while adapting practical details—search terms, proof, regional pages, and communication expectations—to fit the reader in front of you.",
        ],
      },
      {
        heading: "How search phrasing and intent diverge",
        paragraphs: [
          "Keyword research across India and the US routinely reveals subtle splits even inside identical software or service categories. Buyers in India frequently append city names, direct cost or package queries, or platform implementation words, whereas US searchers often filter around industry specialization, compliance standards, or direct alternatives to incumbent tools.",
          "Running one blended Google Ads campaign across both geographies usually skews fast. Because click costs in US search auctions are often dramatically higher than Indian auctions, shared budgets either spend out immediately on US clicks before Indian campaigns gather data, or optimize exclusively toward cheaper Indian conversions when automated bidding chases raw volume.",
          "Separating campaigns by country—with separate budgets, distinct currency conversion values, and dedicated landing pages—gives each market a fair test and keeps reporting intelligible.",
        ],
      },
      {
        heading: "Clarity and trust cues on landing pages",
        paragraphs: [
          "Across both countries, prospective customers look closely for signs that a remote team is grounded and reliable before filling out an inquiry form. Yet what reassures a reader varies slightly by context.",
          "US buyers reviewing an India-based agency or software partner generally want immediate clarity on communication overlap, data privacy commitments, direct ownership of accounts, and plain, uncluttered writing free of stiff corporate jargon. If your website reads calmly, sets clear expectations around video calls during US morning hours, and avoids hyperbolic claims, distance rarely stands in the way.",
          "Indian buyers, meanwhile, often look quickly for whether a partner understands local platform dynamics, INR billing clarity, GST-ready invoicing where relevant, and practical execution speed without bloated multinational agency retainers. Showing both regional cues clearly—without burying either audience in irrelevant footnotes—builds trust faster than vague global slogans.",
        ],
      },
      {
        heading: "Keeping remote delivery steady across time zones",
        paragraphs: [
          "Marketing across Indian Standard Time and US Eastern or Pacific hours turns into a genuine advantage when structured calmly. Rather than forcing constant late-night meetings, the best rhythm pairs focused daytime execution in India with concise written updates arriving in US clients' inboxes first thing in the morning.",
          "When video calls are scheduled—such as initial scoping calls or monthly performance reviews—keeping overlap windows predictable protects deep work on both sides. Content drafts, ad changes, and landing page previews go out asynchronously with concrete questions, allowing founders and marketing managers to review on their own schedule instead of sitting through status slides.",
          "Whether you are an Indian firm winning your first US accounts or a US company building demand in India, strong cross-border marketing comes down to respecting how each buyer reads, searches, and decides—then keeping every promise made on the page consistent with how your team actually works online.",
        ],
      },
    ],
  },
  {
    index: "III",
    slug: "landing-page-clarity-before-more-ad-spend",
    href: "/insights/landing-page-clarity-before-more-ad-spend",
    title: "Fix the Landing Page Before You Raise the Ad Budget",
    metaTitle: "Fix the Landing Page Before You Raise the Ad Budget",
    metaDescription:
      "Why scaling Google or Meta Ads onto a confusing destination page compounds wasted clicks—and five checks to run before touching campaign bids.",
    topic: "Conversion",
    publishedLabel: "December 2026",
    readTime: "4 min read",
    summary:
      "Why increasing paid spend onto an unclear offer compounds wasted clicks—and five plain checks to run before adjusting bids.",
    relatedService: {
      label: "Explore Website Design and Landing Pages",
      href: "/services/website-design-and-landing-pages",
    },
    sections: [
      {
        heading: "Ad platforms amplify whatever page sits behind the click",
        paragraphs: [
          "When paid campaigns feel slow to produce inquiries, the first instinct is almost always inside the ad account: test new headlines, expand targeting, switch bidding strategies, or raise daily budgets so the algorithm has more data to learn from. Yet if the destination page leaves prospective buyers confused within five seconds, sending more traffic simply scales the leak.",
          "Google Ads and Meta Ads can buy attention from exactly the right person at the right moment. What they cannot do is explain an unclear offer, calm doubts about scope, or fix a sluggish form on a mobile screen. Those jobs belong entirely to the landing page.",
          "Before adding another rupee or dollar to ad spend, spending a few days auditing the post-click experience nearly always yields clearer, more durable gains than tweaking campaign knobs.",
        ],
      },
      {
        heading: "Check one: Does the first screen match the promise of the ad?",
        paragraphs: [
          "Open the exact ad copy your prospect sees, then immediately open the destination URL on a 360px phone screen. Can a busy reader verify in five seconds that they landed in the right place? Too many campaigns promise a concrete service—such as B2B email retention or technical SEO—and dump visitors onto a broad homepage headline talking abstractly about growth.",
          "When the landing page echoes the same specific problem and audience named in the ad, visitors stay long enough to read the rest of your case.",
        ],
      },
      {
        heading: "Check two: Can a buyer tell what happens after they click submit?",
        paragraphs: [
          "Mystery creates hesitation. Generic forms saying 'Submit' with zero context leave serious buyers wondering whether they will be added to an automated drip sequence, called unexpectedly, or ignored for a week. Simply stating how you respond—for example, whether an inquiry leads to a brief online video call and a written scope—makes qualified buyers far more willing to write a thoughtful message.",
          "Whenever a campaign targets buyers in both India and the United States, clarify time-zone expectations and currencies on the landing page itself so visitors never wonder whether your team supports their region.",
        ],
      },
      {
        heading: "Check three: How fast and clean is the mobile experience?",
        paragraphs: [
          "Across both India and the United States, a huge share of Meta and search ad clicks open inside mobile browsers—frequently on mid-range connections or inside in-app webviews. Heavy hero animations, oversized unoptimized images, pop-up chat widgets covering half the screen, and cramped buttons silently turn motivated prospects away before the first paragraph even renders.",
          "Testing every campaign landing page at a narrow mobile viewport and checking real page speed metrics eliminates technical friction that ad platforms even penalize directly through lower Quality Scores. A clean single-column page that loads quickly in plain text beats an ornate interactive layout that stalls on a train commute.",
        ],
      },
      {
        heading: "Checks four and five: Objection handling and tracking accuracy",
        paragraphs: [
          "Every considered purchase carries two or three predictable hesitations: pricing clarity, contract flexibility, ownership of accounts, or timeline expectations. Addressing those questions directly in plain language near the call to action turns quiet doubts into informed inquiries—without forcing readers to hunt through buried footer links.",
          "Finally, verify before raising spend that form submissions, errors, and confirmation states actually reflect reality. Only genuine deliveries should trigger conversion events and success messages. When tracking stays clean and the landing page communicates calmly, every subsequent test inside Google Ads or Meta Ads becomes easier to read and far less expensive to scale.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}
