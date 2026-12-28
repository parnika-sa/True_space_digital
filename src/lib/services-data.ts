export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  item: string;
  detail: string;
}

export interface ServiceDetail {
  index: string;
  slug: string;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  fitSummary: string;
  marketNote: string;
  cadenceNote: string;
  whoItIsFor: string[];
  theProblem: string[];
  whatWeDo: {
    heading: string;
    detail: string;
  }[];
  whatYouReceive: ServiceDeliverable[];
  howWeMeasureIt: {
    metric: string;
    purpose: string;
  }[];
  faqs: [ServiceFaqItem, ServiceFaqItem, ServiceFaqItem, ServiceFaqItem];
}

export const SERVICES_DETAIL: ServiceDetail[] = [
  {
    index: "01",
    slug: "seo",
    href: "/services/seo",
    title: "SEO",
    metaTitle: "SEO Services for India & US Businesses",
    metaDescription:
      "Technical SEO, search-intent page architecture, and plain-English reporting for businesses in India and the United States.",
    eyebrow: "01 / Search Engine Optimization",
    headline:
      "Search visibility built around how real buyers look for what you sell.",
    lead: "We structure your site technically, align core service and product pages with commercial search intent, and strengthen authority signals so search engines and prospective customers understand what you offer.",
    fitSummary: "B2B services, SaaS, and regional or cross-border brands",
    marketNote: "Tailored search phrasing for Indian and US buyers",
    cadenceNote: "Technical fixes first, ongoing monthly iteration",
    whoItIsFor: [
      "Businesses in India or the United States that want steady inbound leads without relying exclusively on paid ad auctions.",
      "Companies whose websites look presentable to visitors but fail to appear when prospective customers search specific service, category, or comparison queries.",
      "Teams entering a second geography—such as an Indian company expanding into US search results or a US firm strengthening its Indian footprint.",
    ],
    theProblem: [
      "Many sites treat SEO as publishing disconnected blog posts while core service pages remain thin, slow, or confusingly structured. Search engines cannot tell which page should rank for high-intent terms, and visitors who do arrive find unclear next steps.",
      "Cross-border sites face an additional issue: mixing regional terminology, currencies, or location pages without clean canonical and regional structure causes pages to compete against one another or miss local search intent.",
    ],
    whatWeDo: [
      {
        heading: "Technical crawl and index cleanup",
        detail:
          "Audit site speed, mobile rendering, crawl directives, internal link hierarchy, redirect chains, duplicate URLs, and structured schema markup.",
      },
      {
        heading: "Commercial keyword and intent mapping",
        detail:
          "Research how buyers in your target Indian or US markets phrase high-intent searches, then assign one clear topic to each page to avoid internal overlap.",
      },
      {
        heading: "Core page restructuring and on-page copy",
        detail:
          "Improve titles, headings, page flow, internal links, and supporting copy on service, category, and comparison pages so visitors understand your offer quickly.",
      },
      {
        heading: "Search Console and editorial link stewardship",
        detail:
          "Monitor indexation shifts, fix emerging technical errors, and guide credible resource or digital PR outreach—strictly avoiding spammy link networks.",
      },
    ],
    whatYouReceive: [
      {
        item: "Technical & Architecture Audit",
        detail:
          "Prioritized list of crawl, speed, mobile, and index fixes ordered by practical impact.",
      },
      {
        item: "Search-Intent Keyword Map",
        detail:
          "Page-by-page mapping linking target buyer queries in India and/or the US to existing or planned URLs.",
      },
      {
        item: "On-Page Copy & Metadata Implementation",
        detail:
          "Written title tags, meta descriptions, heading hierarchies, schema markup, and updated page copy.",
      },
      {
        item: "Monthly Search Performance Brief",
        detail:
          "Plain-English review covering Search Console impressions, non-branded clicks, conversion actions, and next month's sprint tasks.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Non-branded impressions and clicks",
        purpose:
          "Shows whether pages are surfacing for buyers searching services or categories rather than your company name alone.",
      },
      {
        metric: "Commercial page indexation and technical health",
        purpose:
          "Confirms search engines are crawling and indexing your highest-value pages cleanly on mobile.",
      },
      {
        metric: "Organic inquiries and qualified actions",
        purpose:
          "Tracks contact form submissions, quote requests, or booked demos originating from organic search sessions.",
      },
      {
        metric: "Page engagement and bounce patterns",
        purpose:
          "Flags landing pages where search traffic arrives but leaves before reading or acting.",
      },
    ],
    faqs: [
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No. Nobody outside Google controls search algorithm updates or competitor actions, so any agency promising fixed rankings is guessing. We commit to sound technical structure, buyer-focused pages, and transparent reporting on how visibility and organic inquiries progress.",
      },
      {
        question: "How long does SEO usually take to show movement?",
        answer:
          "Technical cleanup and updated metadata on existing pages can begin improving crawl clarity within weeks. Meaningful growth in competitive non-branded search traffic typically builds over three to six months as pages are indexed, refined, and supported by useful content.",
      },
      {
        question: "Can you optimize one website for both India and the US?",
        answer:
          "Yes, provided the site structure matches your business model. Depending on how you sell, that may mean distinct regional landing pages, currency-aware service details, or clean hreflang/targeting signals so buyers in each country see relevant messaging.",
      },
      {
        question: "Do we need to rewrite our entire website before starting SEO?",
        answer:
          "Rarely. In most cases we start by fixing technical blockers and strengthening your highest-priority commercial pages first, rather than delaying every improvement behind a full site rebuild.",
      },
    ],
  },
  {
    index: "02",
    slug: "social-media-marketing",
    href: "/services/social-media-marketing",
    title: "Social Media Marketing",
    metaTitle: "Social Media Marketing for India & US Brands",
    metaDescription:
      "Structured LinkedIn and Instagram editorial presence for B2B and consumer brands in India and the United States.",
    eyebrow: "02 / Social Media Marketing",
    headline:
      "Consistent social channels built around substance, not daily noise.",
    lead: "We plan, write, and structure social media programmes—primarily LinkedIn and Instagram—so prospective buyers, partners, and candidates immediately understand what you stand for when they check your profile.",
    fitSummary: "Founders, B2B teams, and considered consumer brands",
    marketNote: "Cultural tone tuned separately for India and US audiences",
    cadenceNote: "Planned monthly editorial calendars with batch approvals",
    whoItIsFor: [
      "Businesses whose LinkedIn or Instagram accounts sit dormant for months—or post sporadic updates that do not reflect the real quality of their work.",
      "B2B founders and service leaders who want a credible, human voice in front of US or Indian decision-makers without spending hours staring at a blank screen.",
      "Consumer and SaaS brands seeking consistent visual and written identity across organic posts before prospects ever click through to the website.",
    ],
    theProblem: [
      "Most agency social retainers chase arbitrary posting quotas with generic motivational templates and hollow tips. That fills a calendar, yet readers scroll right past because the posts sound like everyone else.",
      "Meanwhile, prospective buyers almost always check your social profiles after hearing about you. An outdated or off-tone feed undermines confidence built on your website or sales calls.",
    ],
    whatWeDo: [
      {
        heading: "Channel and pillar definition",
        detail:
          "Select only the one or two platforms where your buyers actually spend time—usually LinkedIn for B2B and Instagram or YouTube Shorts where visual discovery fits.",
      },
      {
        heading: "Voice extraction and editorial briefs",
        detail:
          "Draw themes directly from real customer objections, product nuances, service breakdowns, and market observations rather than generic internet quotes.",
      },
      {
        heading: "Post copywriting and clean visual templates",
        detail:
          "Write crisp posts, carousels, and clean editorial graphics matched to your brand palette and typography so every asset looks cohesive.",
      },
      {
        heading: "Scheduling, comment prompts, and monthly review",
        detail:
          "Deliver full monthly calendars ahead of time for simple approval, monitor audience replies, and refine formats based on meaningful saves and profile clicks.",
      },
    ],
    whatYouReceive: [
      {
        item: "Platform Strategy & Content Pillars",
        detail:
          "Clear playbook defining tone, recurring topics, visual formatting rules, and posting cadence.",
      },
      {
        item: "Monthly Approved Content Calendar",
        detail:
          "Written copy, carousel copy decks, and ready-to-publish visual layouts delivered in advance for feedback.",
      },
      {
        item: "Profile & Bio Restructuring",
        detail:
          "Updated headlines, descriptions, featured links, and visual headers aligned with your website messaging.",
      },
      {
        item: "Monthly Engagement & Traffic Review",
        detail:
          "Summary of which topics sparked genuine discussion, saves, profile visits, and referral clicks to your site.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Profile visits and outbound website clicks",
        purpose:
          "Measures whether readers are curious enough about a post to inspect what your company actually offers.",
      },
      {
        metric: "Saves, shares, and substantive comments",
        purpose:
          "Indicates content resonated deeply enough to keep or discuss, rather than passive thumb-stops.",
      },
      {
        metric: "Topic-level reach trends",
        purpose:
          "Reveals which themes earn attention organically across your target Indian or US industry.",
      },
      {
        metric: "Assisted inquiry mentions",
        purpose:
          "Captures prospects who reference your posts during sales calls or contact form inquiries.",
      },
    ],
    faqs: [
      {
        question: "Do we have to be on every social platform?",
        answer:
          "No. Spreading limited time across five platforms usually creates five weak profiles. We recommend focusing on the one or two channels most relevant to how your buyers evaluate businesses.",
      },
      {
        question: "How do you capture our company's real voice?",
        answer:
          "Before drafting a single post, we review your existing materials, ask targeted questions about common client misunderstandings, and share initial sample drafts to calibrate tone and vocabulary.",
      },
      {
        question: "Do you respond to comments and direct messages for us?",
        answer:
          "We draft suggested replies and flag substantive prospect messages promptly, while keeping technical or commercial commitments firmly with your team so nothing inaccurate is ever promised.",
      },
      {
        question: "Can organic social media replace paid ads or SEO?",
        answer:
          "Organic social works best as a trust and familiarity channel rather than an instant demand switch. It strengthens buyer confidence alongside search or paid acquisition, rather than replacing them.",
      },
    ],
  },
  {
    index: "03",
    slug: "google-and-meta-ads",
    href: "/services/google-and-meta-ads",
    title: "Google and Meta Ads",
    metaTitle: "Google Ads & Meta Ads Management",
    metaDescription:
      "Structured Google Search and Meta paid campaigns with direct account ownership and zero ad-spend markups for India and US businesses.",
    eyebrow: "03 / Paid Acquisition",
    headline:
      "Disciplined paid media where every rupee or dollar is accounted for.",
    lead: "We build, manage, and refine Google Ads and Meta Ads inside ad accounts you own outright—pairing tight targeting and honest creative with landing pages built to convert the click.",
    fitSummary: "Businesses with validated offers ready to acquire demand",
    marketNote: "Separate campaign structuring for INR and USD budgets",
    cadenceNote: "Weekly bid, query, and creative hygiene reviews",
    whoItIsFor: [
      "Businesses in India or the United States that have proven customers want their product or service and now want predictable testing on paid search or paid social.",
      "Teams currently spending on Google or Meta who suspect budget is leaking into irrelevant search terms, broad audiences, or poorly aligned landing pages.",
      "Founders tired of agency lockboxes who insist on keeping full billing and historical data ownership inside their own ad accounts.",
    ],
    theProblem: [
      "Default ad platform settings favour spending budget broadly—matching search ads to loose queries, auto-expanding audiences, and optimizing for cheap clicks rather than qualified leads or sales.",
      "Even well-built campaigns fail when ads send buyers to a slow homepage instead of a clear landing page that continues the exact promise of the ad.",
    ],
    whatWeDo: [
      {
        heading: "Conversion tracking and account hygiene",
        detail:
          "Verify form, call, or purchase tracking before spending meaningfully, and build clean campaign naming and separation across regions or offers.",
      },
      {
        heading: "Intent-led Google Search structuring",
        detail:
          "Separate high-intent commercial keywords from broad research queries, maintain active negative keyword lists, and write clear ad copy without inflated hype.",
      },
      {
        heading: "Audience and creative testing on Meta",
        detail:
          "Test distinct angles, headlines, and static or short-form creative variants for prospecting and retargeting rather than boosting random posts.",
      },
      {
        heading: "Landing page alignment and budget discipline",
        detail:
          "Review post-click behaviour weekly and flag landing page friction immediately so media spend does not subsidize confusing destination pages.",
      },
    ],
    whatYouReceive: [
      {
        item: "Account & Tracking Audit / Setup",
        detail:
          "Verified conversion events, UTM conventions, and structured Google Ads and Meta Ads account setup under your ownership.",
      },
      {
        item: "Campaign Architecture & Ad Copy",
        detail:
          "Segmented ad groups/ad sets, negative keyword lists, headlines, descriptions, and creative briefs.",
      },
      {
        item: "Weekly Optimization Routine",
        detail:
          "Ongoing pruning of wasted search terms, creative fatigue checks, and pacing controls against your target budget.",
      },
      {
        item: "Monthly Spend & Outcome Report",
        detail:
          "Clear breakdown of platform spend, click cost, qualified conversions, and specific changes scheduled for the coming cycle.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Cost per qualified lead or inquiry",
        purpose:
          "Separates genuine buyer inquiries from spam submissions or unqualified clicks.",
      },
      {
        metric: "Search term and placement quality",
        purpose:
          "Checks that Google Search budgets buy relevant buyer intent rather than unrelated queries.",
      },
      {
        metric: "Post-click landing page conversion rate",
        purpose:
          "Isolates whether performance changes stem from ad targeting or page clarity.",
      },
      {
        metric: "Blended acquisition efficiency",
        purpose:
          "Looks at paid media alongside organic and direct inquiries so channels are judged fairly.",
      },
    ],
    faqs: [
      {
        question: "Is ad spend paid through True Space Digital?",
        answer:
          "No. Your payment method sits directly inside your own Google Ads and Meta Business Manager accounts. We never pool your ad spend through agency accounts or take a hidden cut on media costs.",
      },
      {
        question: "Should we start with Google Ads or Meta Ads?",
        answer:
          "If people already search explicitly for what you sell, Google Search usually captures warmer intent first. If your product creates a new category or relies on visual discovery and education, Meta Ads often makes more sense—or both work together with retargeting.",
      },
      {
        question: "Do you handle creative design for Meta Ads?",
        answer:
          "Yes. We write ad copy, map the messaging hooks, and design clean static or structured carousel creative aligned with your visual identity, or brief your team when product photography or founder video is needed.",
      },
      {
        question: "Can you guarantee a specific return on ad spend?",
        answer:
          "No. Ad performance depends on market competition, offer pricing, sales follow-up speed, and website clarity alongside campaign management. We share clear benchmarks and tighten waste steadily rather than promising fixed outcomes.",
      },
    ],
  },
  {
    index: "04",
    slug: "content-marketing",
    href: "/services/content-marketing",
    title: "Content Marketing",
    metaTitle: "Content Marketing Services for India & US",
    metaDescription:
      "Plain-English guides, comparison pages, and editorial assets shaped around real buyer questions for India and US businesses.",
    eyebrow: "04 / Content Marketing",
    headline:
      "Clear, useful writing that answers buyer doubts before a call ever happens.",
    lead: "We research what prospective customers genuinely weigh before buying, then produce guides, comparison pages, and resource libraries written in crisp, human English—never generic keyword padding.",
    fitSummary: "Complex B2B services, SaaS, and high-trust purchases",
    marketNote: "Editorial depth matched to Indian and US reading habits",
    cadenceNote: "Planned monthly editorial sprints from outline to publish",
    whoItIsFor: [
      "Companies selling considered products or services where buyers research thoroughly, compare alternatives, and ask detailed questions before contacting sales.",
      "Teams whose sales staff repeatedly answer the same five questions on calls because nothing on the website explains them clearly.",
      "Organizations that want evergreen articles and buyer resources supporting SEO, sales outreach, and email nurture simultaneously.",
    ],
    theProblem: [
      "High-volume automated blog production has flooded the web with shallow 800-word summaries that say nothing specific. Buyers spot generic prose in seconds, and it undermines trust rather than building it.",
      "At the other extreme, deep internal subject knowledge stays trapped in founders' heads or long PDF decks instead of helping prospective clients evaluate fit online.",
    ],
    whatWeDo: [
      {
        heading: "Buyer-question and topic discovery",
        detail:
          "Interview your team and examine search demand to identify comparison questions, pricing objections, implementation concerns, and decision criteria.",
      },
      {
        heading: "Detailed editorial outlines before drafting",
        detail:
          "Agree on structure, examples, point of view, and internal link targets upfront so every article has a genuine thesis.",
      },
      {
        heading: "Human-edited long-form writing",
        detail:
          "Draft clear, direct articles, comparison pages, and resource guides formatted for easy scanning with descriptive headings and concrete takeaways.",
      },
      {
        heading: "Repurposing across email and social",
        detail:
          "Connect each published piece to relevant service pages, newsletter highlights, and social posts so strong research works across multiple channels.",
      },
    ],
    whatYouReceive: [
      {
        item: "Quarterly Editorial Roadmap",
        detail:
          "Prioritized schedule of buyer guides, comparison articles, and foundational resources mapped to your sales funnel.",
      },
      {
        item: "Structured Briefs & Outlines",
        detail:
          "Target audience, search intent, angle, and structural outline approved prior to drafting.",
      },
      {
        item: "Publication-Ready Articles & Pages",
        detail:
          "Edited copy, metadata, internal link recommendations, and clean web formatting ready for your CMS.",
      },
      {
        item: "Distribution & Refresh Notes",
        detail:
          "Companion social/email snippets plus periodic updates to keep high-performing pieces accurate over time.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Organic search entry on buyer topics",
        purpose:
          "Tracks whether guides earn visibility for practical mid- and bottom-funnel questions.",
      },
      {
        metric: "Next-step click paths",
        purpose:
          "Monitors how many readers move from an editorial guide onto a service, pricing, or contact page.",
      },
      {
        metric: "Sales team adoption",
        purpose:
          "Checks whether your team actively sends articles to prospects to clarify scope or objections.",
      },
      {
        metric: "Read depth and engagement quality",
        purpose:
          "Shows whether structure and clarity hold real readers through key sections.",
      },
    ],
    faqs: [
      {
        question: "How do you write accurately about specialized industries?",
        answer:
          "We rely on structured briefing conversations with your team, product documentation, and direct source research—never guessing technical claims. You review every piece for factual precision prior to publication.",
      },
      {
        question: "How many articles per month make sense?",
        answer:
          "Usually two to four thorough, genuinely helpful pieces per month outperform ten rushed posts. Volume scales cleanly once quality and internal link workflows are steady.",
      },
      {
        question: "Can content marketing support US and Indian audiences together?",
        answer:
          "Yes. When regional rules, terminology, or buying processes differ meaningfully, we note regional specifics explicitly or prepare market-specific comparison pages.",
      },
      {
        question: "Does content marketing include updating older articles?",
        answer:
          "Yes. Refreshing outdated pages that already receive impressions often delivers faster clarity and search gains than writing from scratch every week.",
      },
    ],
  },
  {
    index: "05",
    slug: "email-marketing",
    href: "/services/email-marketing",
    title: "Email Marketing",
    metaTitle: "Email Marketing & Lifecycle Automation",
    metaDescription:
      "Lifecycle email flows, onboarding sequences, and clean campaigns for India and US businesses building owned retention channels.",
    eyebrow: "05 / Email Marketing",
    headline:
      "An owned channel that stays dependable even as ad auctions fluctuate.",
    lead: "We design, write, and configure lifecycle automations and measured email campaigns that onboard new leads, welcome buyers, and keep customers returning without aggressive inbox fatigue.",
    fitSummary: "E-commerce, SaaS, and high-consideration service firms",
    marketNote: "Consent-compliant practices for Indian and US inboxes",
    cadenceNote: "Core automated flows first, steady campaign rhythm",
    whoItIsFor: [
      "Businesses paying repeatedly to attract prospects who subscribe or inquire once and never hear anything thoughtful afterward.",
      "E-commerce and SaaS companies sitting on a growing subscriber or customer list that only hears from them during random holiday discounts.",
      "Teams switching or cleaning up ESP setups who want better deliverability, segmentation, and plain-text or clean editorial templates.",
    ],
    theProblem: [
      "Treating an email list as a megaphone for constant promotions drives unsubscribes, spam complaints, and declining inbox placement—while automated lifecycle gaps leave welcome and follow-up moments empty.",
      "On the technical side, missing SPF, DKIM, or DMARC records and uncleaned inactive lists quietly send important messages straight into spam folders.",
    ],
    whatWeDo: [
      {
        heading: "Authentication and deliverability audit",
        detail:
          "Check sending domain records (SPF, DKIM, DMARC), list hygiene rules, suppression segments, and consent capture before scaling volume.",
      },
      {
        heading: "Lifecycle automation architecture",
        detail:
          "Build practical automated flows such as welcome sequences, inquiry follow-up, onboarding check-ins, abandoned cart reminders, or win-back nudges.",
      },
      {
        heading: "Editorial and promotional campaign writing",
        detail:
          "Draft readable, well-paced emails designed to look clear on both mobile phones and desktop clients without bloated image-only layouts.",
      },
      {
        heading: "Segmentation and cadence testing",
        detail:
          "Separate active readers, recent buyers, and unengaged subscribers so frequency fits actual customer interest.",
      },
    ],
    whatYouReceive: [
      {
        item: "Deliverability & List Hygiene Checklist",
        detail:
          "Audit of domain authentication, opt-in alignment, and suppression rules to protect inbox placement.",
      },
      {
        item: "Automated Lifecycle Flows",
        detail:
          "Written and configured welcome, nurture, post-purchase, or re-engagement email sequences inside your ESP.",
      },
      {
        item: "Modular Campaign Templates",
        detail:
          "Lightweight, mobile-legible email layouts aligned with your brand typography and colours.",
      },
      {
        item: "Monthly Retention & Click Report",
        detail:
          "Review of delivered volume, click behaviour, conversion actions, list growth, and unsubscribe health.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Click-through and reply rates",
        purpose:
          "Provides far clearer intent signals than open rates alone, which privacy filters often inflate.",
      },
      {
        metric: "Attributed conversions and repeat inquiries",
        purpose:
          "Tracks purchases, demo bookings, or direct replies triggered by automated flows and campaigns.",
      },
      {
        metric: "Bounce, spam complaint, and unsubscribe rates",
        purpose:
          "Protects sender reputation and keeps sending cadence respectful.",
      },
      {
        metric: "Subscriber list health",
        purpose:
          "Monitors active engagement share over 60 to 90 days rather than vanity total list size.",
      },
    ],
    faqs: [
      {
        question: "Which email platforms do you work inside?",
        answer:
          "We work comfortably across widely used tools such as Klaviyo, Mailchimp, HubSpot, Brevo, ConvertKit, and Customer.io—always inside an account owned by your company.",
      },
      {
        question: "Do we need heavily designed graphic emails for every send?",
        answer:
          "Not always. B2B and service businesses often see stronger replies and inbox placement from crisp, well-structured letter-style emails, while e-commerce brands benefit from clean modular product layouts.",
      },
      {
        question: "How do you handle email consent and privacy expectations?",
        answer:
          "We only recommend sending to genuinely opted-in contacts, maintain clear one-click unsubscribe links in every campaign, and align list practices with applicable Indian and US rules.",
      },
      {
        question: "What comes first—campaigns or automated flows?",
        answer:
          "Foundational flows like welcome and post-inquiry follow-up usually come first because they work continuously for every new subscriber, after which regular editorial or product campaigns layer on top.",
      },
    ],
  },
  {
    index: "06",
    slug: "website-design-and-landing-pages",
    href: "/services/website-design-and-landing-pages",
    title: "Website Design and Landing Pages",
    metaTitle: "Website Design & Landing Pages",
    metaDescription:
      "Fast, mobile-first websites and focused landing pages designed around clear messaging and accessibility for India and US businesses.",
    eyebrow: "06 / Web & Conversion",
    headline:
      "Clear, fast pages built so the traffic you earn turns into action.",
    lead: "We design and build conversion-focused websites and dedicated campaign landing pages—combining plain-English messaging hierarchy, accessible mobile-first engineering, and fast load performance.",
    fitSummary: "Teams launching campaigns or outgrowing cluttered legacy sites",
    marketNote: "Tested across mobile connections common in India and the US",
    cadenceNote: "Fixed-scope sprints or ongoing landing page iteration",
    whoItIsFor: [
      "Businesses running paid ads or SEO onto slow, bloated, or confusing web pages where prospective customers struggle to see what you offer or how to take the next step.",
      "Companies updating their positioning who need a crisp marketing website that looks credible on every screen from a 360px phone to an office monitor.",
      "Marketing teams launching specific service offers, regional Indian or US landing pages, or product lines that deserve focused destination pages.",
    ],
    theProblem: [
      "Many marketing websites prioritize decorative motion, vague slogans, and stock templates over basic comprehension. Visitors spend ten seconds scanning the top of the page, fail to understand who it is for, and hit the back button.",
      "Heavy scripts, unoptimized images, and cramped mobile navigation further penalize both ad Quality Scores and organic search performance.",
    ],
    whatWeDo: [
      {
        heading: "Messaging hierarchy and page wireframing",
        detail:
          "Clarify headline, offer proof, objection handling, and primary call to action before opening visual design tools.",
      },
      {
        heading: "Editorial visual design",
        detail:
          "Design calm, structured layouts with strong typographic contrast, generous whitespace, and clear visual cues aligned with your brand.",
      },
      {
        heading: "Fast, accessible front-end build",
        detail:
          "Develop mobile-first responsive pages using modern stacks such as Next.js, TypeScript, and Tailwind CSS—or clean WordPress/Webflow implementations—with WCAG 2.1 AA contrast and keyboard standards.",
      },
      {
        heading: "Tracking and form QA",
        detail:
          "Test forms, spam protection, analytics events (respecting visitor cookie choices), and responsive layout checks across phone and desktop viewports prior to launch.",
      },
    ],
    whatYouReceive: [
      {
        item: "Copy & Wireframe Blueprint",
        detail:
          "Section-by-section structure and plain-English page copy written specifically for conversion clarity.",
      },
      {
        item: "Responsive Design & Front-End Build",
        detail:
          "Production-ready pages tested at mobile 360px, tablet, and desktop widths with clean code ownership.",
      },
      {
        item: "Technical SEO & Accessibility Hygiene",
        detail:
          "Semantic headings, unique page metadata, keyboard-navigable menus, and fast Core Web Vitals.",
      },
      {
        item: "Verified Form & Event Setup",
        detail:
          "Spam-protected contact or quote workflows tested end to end before pointing paid or organic traffic.",
      },
    ],
    howWeMeasureIt: [
      {
        metric: "Primary inquiry conversion rate",
        purpose:
          "Tracks the share of qualified landing page visits resulting in completed quote requests or signups.",
      },
      {
        metric: "Mobile Lighthouse performance and Core Web Vitals",
        purpose:
          "Ensures pages load fast even over uneven mobile data connections.",
      },
      {
        metric: "Scroll progression and CTA visibility",
        purpose:
          "Identifies where readers pause, skip, or drop before reaching the form.",
      },
      {
        metric: "Form completion vs. abandonment",
        purpose:
          "Shows whether unnecessary form fields are slowing serious inquiries down.",
      },
    ],
    faqs: [
      {
        question: "Do we own the website code, domain, and hosting accounts?",
        answer:
          "Yes, completely. Everything sits inside your Git repository, domain registrar, and Vercel or CMS hosting account—never tied to proprietary agency platforms.",
      },
      {
        question: "Do you write the page copy or do we need to supply it?",
        answer:
          "We write the copy as part of the design process based on short discovery interviews and your existing materials, because layout and messaging work best when shaped together.",
      },
      {
        question: "Can you design standalone landing pages without rebuilding our whole website?",
        answer:
          "Yes. Focused landing pages for Google Ads, Meta Ads, or specific regional Indian or US offers are often the fastest way to improve acquisition before investing in a larger site overhaul.",
      },
      {
        question: "What technology stack do you use for builds?",
        answer:
          "For custom marketing sites and fast landing pages we typically build in Next.js, TypeScript, and Tailwind CSS deployed on Vercel, while also collaborating cleanly inside Webflow or WordPress where your team already manages content.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DETAIL.find((s) => s.slug === slug);
}
