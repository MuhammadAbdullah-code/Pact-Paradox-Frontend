export const site = {
  name: "Pact Paradox",
  tagline: "Growth without the guesswork",
  phone: "+1 (415) 555-0148",
  phoneHref: "tel:+14155550148",
  email: "hello@pactparadox.com",
  whatsapp: "https://wa.me/14155550148",
  address: "Suite 1400, 88 Market Row, San Francisco, CA",
  hours: "Mon – Fri · 9:00 – 18:00 PT",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "X", href: "https://x.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export type Service = {
  slug: string;
  title: string;
  group: "Performance" | "Creative" | "Build" | "Growth Ops";
  short: string;
  overview: string;
  benefits: string[];
  deliverables: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "seo",
    title: "SEO",
    group: "Performance",
    short: "Compound organic growth built on technical rigour and topical authority.",
    overview:
      "We build organic search programmes that compound. Every engagement starts with a full crawl, an intent map of your category, and a revenue model that ties rankings to pipeline — not vanity keywords.",
    benefits: [
      "Rank for commercial-intent terms that actually convert",
      "Reduce paid dependency with a durable organic channel",
      "Editorial systems your team can run without us",
      "Monthly forecasting tied to revenue, not impressions",
    ],
    deliverables: ["Technical audit & fix roadmap", "Topical authority map", "Content production", "Digital PR & links"],
    featured: true,
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    group: "Performance",
    short: "Own the map pack in every city you trade in.",
    overview:
      "Multi-location visibility engineered end to end: profile optimisation, citation hygiene, review velocity and location landing pages that rank city by city.",
    benefits: ["Map pack visibility", "Higher call and direction volume", "Review velocity systems", "Location page templates that scale"],
    deliverables: ["GBP optimisation", "Citation cleanup", "Review engine", "Location page build"],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    group: "Performance",
    short: "Crawl, index, render and Core Web Vitals — solved at the source.",
    overview:
      "Log-file analysis, render diffing, index bloat control and Core Web Vitals engineering, delivered as prioritised tickets your developers can ship.",
    benefits: ["Faster indexation", "Green Core Web Vitals", "No wasted crawl budget", "Dev-ready ticket backlog"],
    deliverables: ["Log-file analysis", "Render audit", "CWV engineering", "Migration support"],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    group: "Performance",
    short: "Search, Shopping, PMax and Demand Gen managed to profit, not spend.",
    overview:
      "We manage Google Ads against contribution margin. Full-funnel account structure, first-party conversion signals and creative testing cadence that keeps CPA falling as you scale.",
    benefits: ["Lower blended CPA", "Cleaner attribution signals", "Profitable scaling headroom", "Weekly optimisation cadence"],
    deliverables: ["Account rebuild", "Offline conversion import", "Creative testing", "Profit dashboards"],
    featured: true,
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    group: "Performance",
    short: "Creative-led paid social with a testing engine behind it.",
    overview:
      "Meta wins on creative volume and signal quality. We pair a monthly concept pipeline with clean CAPI implementation and incrementality testing.",
    benefits: ["High-velocity creative testing", "Server-side signal quality", "Incrementality-backed decisions", "Lower CAC at scale"],
    deliverables: ["CAPI setup", "Creative pipeline", "Audience architecture", "Incrementality tests"],
  },
  {
    slug: "tiktok-ads",
    title: "TikTok Ads",
    group: "Performance",
    short: "Native-first creative that performs, not repurposed TV cuts.",
    overview:
      "In-house creators, hook testing and Spark Ads partnerships that make paid feel organic — with the measurement discipline of a performance channel.",
    benefits: ["Native creative production", "Hook-level testing", "Creator partnerships", "Full-funnel measurement"],
    deliverables: ["Creator sourcing", "Hook library", "Spark Ads management", "Weekly reporting"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    group: "Creative",
    short: "Always-on brand presence with a distinct point of view.",
    overview:
      "Strategy, calendar, production and community management for brands that want to be recognised in the feed within three seconds.",
    benefits: ["Consistent brand voice", "Owned audience growth", "Faster content turnaround", "Community that converts"],
    deliverables: ["Channel strategy", "Content calendar", "Production", "Community management"],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    group: "Creative",
    short: "Editorial that earns attention and links, not filler.",
    overview:
      "Subject-matter interviews, original data and distribution baked in from the brief. Content that ranks, earns links and gets sent internally by buyers.",
    benefits: ["Authority in your category", "Sales enablement assets", "Link-earning original data", "Repeatable editorial system"],
    deliverables: ["Editorial strategy", "Long-form production", "Original research", "Distribution plan"],
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    group: "Growth Ops",
    short: "Lifecycle programmes that turn lists into revenue lines.",
    overview:
      "Segmentation, flows and campaign calendars built to raise repeat purchase and pipeline reactivation — with deliverability handled properly.",
    benefits: ["Higher repeat revenue", "Reactivated dormant lists", "Inbox placement fixes", "Templated design system"],
    deliverables: ["Flow architecture", "Template system", "Deliverability audit", "Campaign calendar"],
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    group: "Growth Ops",
    short: "Your CRM, stack and handoffs — wired to work while you sleep.",
    overview:
      "We design the plumbing: lead scoring, routing, enrichment and lifecycle triggers across HubSpot, Klaviyo, Salesforce and friends.",
    benefits: ["Faster lead response", "Cleaner CRM data", "Automated nurture", "Sales/marketing alignment"],
    deliverables: ["Stack audit", "Lifecycle mapping", "Automation build", "Team enablement"],
  },
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    group: "Creative",
    short: "Positioning sharp enough to make the media buy cheaper.",
    overview:
      "Category research, positioning, messaging hierarchy and brand codes — the strategic layer that makes every downstream channel more efficient.",
    benefits: ["Distinct market position", "Message consistency", "Cheaper media through clarity", "Internal alignment"],
    deliverables: ["Category research", "Positioning platform", "Messaging framework", "Brand codes"],
    featured: true,
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    group: "Creative",
    short: "Design systems and campaign assets with a premium finish.",
    overview: "From pitch decks to OOH, an in-house studio that keeps every touchpoint on-brand and production-ready.",
    benefits: ["Consistent visual identity", "Fast asset turnaround", "Production-ready files", "Scalable templates"],
    deliverables: ["Asset system", "Campaign design", "Print & OOH", "Template kits"],
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    group: "Creative",
    short: "Marks built for scale — from favicon to billboard.",
    overview: "Research-led identity design delivered with full usage guidelines and every file format your team will ever need.",
    benefits: ["Distinctive, ownable mark", "Full file library", "Usage guidelines", "Trademark-aware process"],
    deliverables: ["Discovery", "Concept routes", "Refinement", "Brand guidelines"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    group: "Build",
    short: "Interfaces designed around the job the user came to do.",
    overview: "Research, flows, prototypes and a component library your engineers can build against without guesswork.",
    benefits: ["Higher task completion", "Fewer support tickets", "Design system for speed", "Validated before build"],
    deliverables: ["User research", "Flows & wireframes", "Hi-fi prototype", "Component library"],
  },
  {
    slug: "website-design",
    title: "Website Design",
    group: "Build",
    short: "Sites that look expensive and behave even better.",
    overview: "Conversion-first web design with art direction that signals premium at first scroll and holds up on every breakpoint.",
    benefits: ["Premium first impression", "Conversion-first structure", "Responsive by default", "Content system included"],
    deliverables: ["Art direction", "Page design", "Design system", "Handoff"],
    featured: true,
  },
  {
    slug: "website-development",
    title: "Website Development",
    group: "Build",
    short: "Fast, accessible, SEO-ready front ends.",
    overview: "Modern component-based builds with green Core Web Vitals, semantic markup and a CMS your marketing team enjoys using.",
    benefits: ["Green Core Web Vitals", "Accessible markup", "Editor-friendly CMS", "Search-ready structure"],
    deliverables: ["Front-end build", "CMS integration", "QA & accessibility", "Launch support"],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    group: "Build",
    short: "Campaign pages shipped in days, tested every week.",
    overview: "A modular landing page system so new offers, geos and audiences go live without a dev sprint every time.",
    benefits: ["Days, not sprints", "Built-in A/B testing", "Message-match at scale", "Reusable blocks"],
    deliverables: ["Modular block library", "Page builds", "Test plan", "Analytics wiring"],
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    group: "Build",
    short: "Storefronts engineered for AOV and speed.",
    overview: "Theme and headless Shopify builds with merchandising, subscriptions and checkout optimisation baked in.",
    benefits: ["Faster storefronts", "Higher AOV", "Cleaner merchandising", "App bloat removed"],
    deliverables: ["Theme/headless build", "App rationalisation", "Checkout optimisation", "Speed engineering"],
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    group: "Build",
    short: "Enterprise WordPress without the plugin sprawl.",
    overview: "Custom block themes, hardened security and performance tuning for content-heavy sites at scale.",
    benefits: ["No plugin sprawl", "Hardened security", "Fast page loads", "Editorial workflows"],
    deliverables: ["Block theme build", "Migration", "Performance tuning", "Editor training"],
  },
  {
    slug: "conversion-rate-optimization",
    title: "Conversion Rate Optimization",
    group: "Growth Ops",
    short: "Structured experimentation that lifts revenue per session.",
    overview: "Research-backed hypotheses, statistically sound tests and a documented learning library that compounds quarter after quarter.",
    benefits: ["More revenue from existing traffic", "Evidence over opinion", "Documented learnings", "Lower media cost per sale"],
    deliverables: ["Conversion research", "Test roadmap", "Build & QA", "Learning library"],
    featured: true,
  },
  {
    slug: "analytics-reporting",
    title: "Analytics & Reporting",
    group: "Growth Ops",
    short: "One number everyone trusts, updated daily.",
    overview: "Server-side tracking, warehouse-backed modelling and executive dashboards that answer 'is this working?' in five seconds.",
    benefits: ["Trustworthy data", "Server-side tracking", "Channel-level ROI", "Board-ready dashboards"],
    deliverables: ["Measurement plan", "GA4 / server-side setup", "Warehouse pipeline", "Dashboard suite"],
  },
];

export const serviceGroups = ["Performance", "Creative", "Build", "Growth Ops"] as const;

export const stats = [
  { value: 312, suffix: "%", label: "Average organic growth in 12 months" },
  { value: 486, prefix: "$", suffix: "M", label: "Client revenue influenced" },
  { value: 240, suffix: "+", label: "Brands scaled since 2014" },
  { value: 97, suffix: "%", label: "Client retention rate" },
];

export const clients = [
  "NORTHWIND",
  "Lumen&Co",
  "VERTEX",
  "Halcyon",
  "ORBIT PAY",
  "Saffron",
  "MERIDIAN",
  "Kite Labs",
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "SEO" | "Paid Media" | "Web Design" | "Branding" | "E-commerce";
  summary: string;
  year: string;
  stats: { label: string; value: string }[];
  liveUrl: string;
  before: string;
  after: string;
};

export const projects: Project[] = [
  {
    slug: "northwind-organic-engine",
    title: "The organic engine that replaced a $90k/mo ad budget",
    client: "Northwind Logistics",
    category: "SEO",
    summary: "A technical rebuild plus topical authority programme took Northwind from page three to category leader in 11 months.",
    year: "2025",
    stats: [
      { label: "Organic sessions", value: "+412%" },
      { label: "Cost per lead", value: "-63%" },
      { label: "Keywords in top 3", value: "1,284" },
    ],
    liveUrl: "https://example.com",
    before: "Page-three visibility, 41 non-brand keywords, 6.1s LCP",
    after: "Category leader, 1,284 top-3 keywords, 1.4s LCP",
  },
  {
    slug: "lumen-paid-scale",
    title: "Scaling paid spend 5x while cutting CAC by a third",
    client: "Lumen & Co",
    category: "Paid Media",
    summary: "Server-side signals, a creative testing engine and margin-based bidding unlocked profitable scale across Google and Meta.",
    year: "2025",
    stats: [
      { label: "ROAS", value: "4.8x" },
      { label: "CAC", value: "-34%" },
      { label: "Monthly spend", value: "$620k" },
    ],
    liveUrl: "https://example.com",
    before: "2.1x ROAS, single-creative fatigue, broken attribution",
    after: "4.8x ROAS at 5x spend, 40 creatives/mo, clean CAPI signal",
  },
  {
    slug: "vertex-brand-web",
    title: "A brand and site rebuild that doubled enterprise demos",
    client: "Vertex Cloud",
    category: "Web Design",
    summary: "New positioning, identity system and a conversion-first website that finally matched the price point.",
    year: "2024",
    stats: [
      { label: "Demo requests", value: "+118%" },
      { label: "Bounce rate", value: "-41%" },
      { label: "Lighthouse", value: "98" },
    ],
    liveUrl: "https://example.com",
    before: "Generic template, 4.8s load, 0.9% demo conversion",
    after: "Custom design system, 0.9s load, 2.0% demo conversion",
  },
  {
    slug: "saffron-commerce",
    title: "From marketplace dependence to a $12M DTC channel",
    client: "Saffron Home",
    category: "E-commerce",
    summary: "Headless Shopify rebuild, lifecycle programme and CRO cadence turned DTC into the primary revenue line.",
    year: "2025",
    stats: [
      { label: "DTC revenue", value: "$12.4M" },
      { label: "AOV", value: "+27%" },
      { label: "Repeat rate", value: "38%" },
    ],
    liveUrl: "https://example.com",
    before: "82% marketplace revenue, 1.1% CVR, no lifecycle flows",
    after: "54% DTC revenue, 2.7% CVR, 14 lifecycle flows live",
  },
  {
    slug: "halcyon-identity",
    title: "Repositioning a 30-year-old firm for a new category",
    client: "Halcyon Partners",
    category: "Branding",
    summary: "Category research and a complete identity system that let a legacy firm charge premium fees again.",
    year: "2024",
    stats: [
      { label: "Avg. deal size", value: "+52%" },
      { label: "Inbound leads", value: "+96%" },
      { label: "Brand recall", value: "3.1x" },
    ],
    liveUrl: "https://example.com",
    before: "Undifferentiated positioning, price-led pitches",
    after: "Owned category language, premium fee structure",
  },
  {
    slug: "orbitpay-local",
    title: "Map-pack dominance across 46 metro areas",
    client: "OrbitPay",
    category: "SEO",
    summary: "A location page system plus review engine put OrbitPay in the top three of the map pack in 46 of 50 target cities.",
    year: "2025",
    stats: [
      { label: "Top-3 map pack", value: "46 cities" },
      { label: "Calls", value: "+284%" },
      { label: "Review volume", value: "+9x" },
    ],
    liveUrl: "https://example.com",
    before: "9 cities ranking, 3.9 average rating",
    after: "46 cities in top 3, 4.8 average rating",
  },
];

export const projectCategories = ["All", "SEO", "Paid Media", "Web Design", "Branding", "E-commerce"] as const;

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  problem: string;
  strategy: string[];
  execution: string[];
  timeline: { phase: string; window: string; detail: string }[];
  results: { label: string; value: string }[];
  growth: { month: string; value: number }[];
  outcome: string;
  quote: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "northwind-logistics",
    client: "Northwind Logistics",
    industry: "B2B Logistics",
    title: "412% organic growth and a 63% lower cost per lead",
    summary:
      "Northwind was buying every lead. Eleven months later, organic search became their cheapest and largest pipeline source.",
    problem:
      "Northwind depended on paid search for 94% of inbound leads. Rising CPCs pushed cost per qualified lead past $480 while a slow, thin website ranked for almost nothing commercially valuable.",
    strategy: [
      "Rebuild technical foundations before publishing a single new page",
      "Map buyer intent across freight, warehousing and last-mile clusters",
      "Publish service and location pages against a topical authority model",
      "Earn links through original freight-rate research",
    ],
    execution: [
      "Full log-file and render audit; 2,100 index-bloat URLs removed",
      "Core Web Vitals engineering took LCP from 6.1s to 1.4s",
      "68 commercial pages and 14 research pieces published",
      "Digital PR campaign earned 214 referring domains",
    ],
    timeline: [
      { phase: "Discovery & audit", window: "Weeks 1–4", detail: "Crawl, log files, intent mapping, revenue model" },
      { phase: "Technical remediation", window: "Weeks 5–12", detail: "Index control, CWV engineering, internal linking" },
      { phase: "Content & authority", window: "Months 4–9", detail: "Cluster publishing plus digital PR" },
      { phase: "Scale & compound", window: "Months 10–12", detail: "Refresh cadence, CRO on top landing pages" },
    ],
    results: [
      { label: "Organic sessions", value: "+412%" },
      { label: "Cost per lead", value: "-63%" },
      { label: "Qualified pipeline", value: "$18.6M" },
      { label: "Top-3 keywords", value: "1,284" },
    ],
    growth: [
      { month: "Jan", value: 12 },
      { month: "Mar", value: 21 },
      { month: "May", value: 38 },
      { month: "Jul", value: 57 },
      { month: "Sep", value: 78 },
      { month: "Nov", value: 96 },
    ],
    outcome:
      "Organic overtook paid as the primary pipeline source in month nine. Northwind reallocated $90k/month of media spend into new market expansion.",
    quote: {
      text: "They rebuilt the foundation first and refused to publish anything until it was right. That discipline is why the results held.",
      author: "Dana Whitfield",
      role: "VP Marketing, Northwind Logistics",
    },
  },
  {
    slug: "lumen-and-co",
    client: "Lumen & Co",
    industry: "Consumer Electronics",
    title: "5x paid spend at a 34% lower cost of acquisition",
    summary: "A creative engine and clean measurement let Lumen scale from $124k to $620k monthly media without CAC drift.",
    problem:
      "Lumen had plateaued. Attribution was broken after iOS changes, creative refreshed monthly at best, and every attempt to increase spend pushed CAC beyond contribution margin.",
    strategy: [
      "Rebuild measurement on server-side events and margin-based targets",
      "Install a weekly creative concept pipeline",
      "Restructure accounts around incrementality, not last click",
      "Test geo holdouts before every major budget increase",
    ],
    execution: [
      "CAPI and enhanced conversions deployed with warehouse reconciliation",
      "40 new creative concepts produced monthly with hook-level testing",
      "PMax and Advantage+ restructured with asset-group discipline",
      "Six geo holdout tests validated incremental lift",
    ],
    timeline: [
      { phase: "Measurement rebuild", window: "Weeks 1–6", detail: "Server-side events, margin model, dashboards" },
      { phase: "Account restructure", window: "Weeks 6–10", detail: "Consolidation, asset groups, bidding" },
      { phase: "Creative engine", window: "Months 3–6", detail: "Concept pipeline and hook testing cadence" },
      { phase: "Scale", window: "Months 7–12", detail: "Stepped budget increases behind holdout validation" },
    ],
    results: [
      { label: "Blended ROAS", value: "4.8x" },
      { label: "CAC", value: "-34%" },
      { label: "Monthly spend", value: "$620k" },
      { label: "Revenue", value: "+390%" },
    ],
    growth: [
      { month: "Q1", value: 18 },
      { month: "Q2", value: 34 },
      { month: "Q3", value: 62 },
      { month: "Q4", value: 88 },
      { month: "Q5", value: 100 },
      { month: "Q6", value: 118 },
    ],
    outcome: "Lumen now scales spend monthly with a documented playbook and a creative pipeline that never runs dry.",
    quote: {
      text: "The first thing they fixed was our data. Everything else only worked because that came first.",
      author: "Marcus Feld",
      role: "Head of Growth, Lumen & Co",
    },
  },
  {
    slug: "saffron-home",
    client: "Saffron Home",
    industry: "Home & Living",
    title: "Building a $12.4M direct channel in 18 months",
    summary: "Headless commerce, lifecycle marketing and relentless CRO reduced marketplace dependence from 82% to 46%.",
    problem:
      "Saffron sold beautifully on marketplaces and nowhere else. Margins were thin, customer data belonged to someone else, and the DTC site converted at 1.1%.",
    strategy: [
      "Rebuild the storefront headless for speed and merchandising control",
      "Own the customer relationship through lifecycle email and SMS",
      "Run a continuous experimentation programme on PDP and checkout",
      "Shift paid budget toward first-party audiences",
    ],
    execution: [
      "Headless Shopify build shipped in 14 weeks; LCP under one second",
      "14 lifecycle flows launched across email and SMS",
      "41 experiments run, 19 winners shipped",
      "Post-purchase upsell added 9% to AOV",
    ],
    timeline: [
      { phase: "Foundations", window: "Months 1–3", detail: "Headless build, analytics, merchandising" },
      { phase: "Lifecycle", window: "Months 4–7", detail: "Flow architecture, segmentation, deliverability" },
      { phase: "Experimentation", window: "Months 8–14", detail: "PDP, cart and checkout testing programme" },
      { phase: "Expansion", window: "Months 15–18", detail: "New categories and retention offers" },
    ],
    results: [
      { label: "DTC revenue", value: "$12.4M" },
      { label: "Conversion rate", value: "2.7%" },
      { label: "AOV", value: "+27%" },
      { label: "Repeat rate", value: "38%" },
    ],
    growth: [
      { month: "M3", value: 14 },
      { month: "M6", value: 29 },
      { month: "M9", value: 48 },
      { month: "M12", value: 71 },
      { month: "M15", value: 89 },
      { month: "M18", value: 104 },
    ],
    outcome: "Saffron now launches categories DTC-first and negotiates marketplace terms from a position of strength.",
    quote: {
      text: "We stopped renting our customers. That single shift changed the economics of the whole business.",
      author: "Priya Raman",
      role: "Founder, Saffron Home",
    },
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  source: "Google" | "Clutch" | "Video";
};

export const testimonials: Testimonial[] = [
  {
    name: "Dana Whitfield",
    role: "VP Marketing",
    company: "Northwind Logistics",
    rating: 5,
    source: "Google",
    text: "Eleven months in, organic is our largest and cheapest pipeline source. Pact Paradox did what three agencies before them promised.",
  },
  {
    name: "Marcus Feld",
    role: "Head of Growth",
    company: "Lumen & Co",
    rating: 5,
    source: "Clutch",
    text: "They quintupled our spend without moving CAC in the wrong direction. The reporting is the clearest I have seen anywhere.",
  },
  {
    name: "Priya Raman",
    role: "Founder",
    company: "Saffron Home",
    rating: 5,
    source: "Video",
    text: "A genuine partner. They pushed back on ideas that would have cost us money, which is rare and worth a lot.",
  },
  {
    name: "Elliot Marsh",
    role: "CMO",
    company: "Vertex Cloud",
    rating: 5,
    source: "Google",
    text: "The rebrand and site rebuild doubled enterprise demo requests within a quarter. Sales stopped apologising for the website.",
  },
  {
    name: "Amara Osei",
    role: "Director of Ecommerce",
    company: "Halcyon Partners",
    rating: 5,
    source: "Clutch",
    text: "Strategic, calm and precise. Every recommendation came with a model showing what it was worth.",
  },
  {
    name: "Tom Bergstrom",
    role: "Founder",
    company: "Kite Labs",
    rating: 5,
    source: "Video",
    text: "We went from guessing to knowing. That is the honest summary of working with this team.",
  },
];

export const faqs: { category: string; q: string; a: string }[] = [
  {
    category: "Engagements",
    q: "What does a typical engagement look like?",
    a: "Most partnerships start with a 30-day diagnostic — audit, measurement review and a costed roadmap — then move into a rolling monthly retainer with quarterly planning. Project-only work is available for design and build.",
  },
  {
    category: "Engagements",
    q: "Is there a minimum contract length?",
    a: "Retainers run on a three-month initial term, then rolling with 30 days' notice. We would rather earn the renewal than lock you in.",
  },
  {
    category: "Pricing",
    q: "How much should we expect to invest?",
    a: "Retainers begin at $3,500/month for a single channel and typically sit between $9,000 and $25,000/month for multi-channel programmes. Build projects are quoted fixed-scope.",
  },
  {
    category: "Pricing",
    q: "Do you take a percentage of ad spend?",
    a: "No. Percentage-of-spend models reward us for spending more of your money. We charge a flat management fee so the incentive stays on profit.",
  },
  {
    category: "Results",
    q: "When will we see results?",
    a: "Paid media and CRO usually show movement within 30–60 days. SEO and content programmes compound over 6–12 months. We forecast both at the start so expectations are shared.",
  },
  {
    category: "Results",
    q: "Do you guarantee rankings or ROAS?",
    a: "No credible agency can. We do commit to forecast models, transparent reporting and monthly reviews where we show exactly what moved and why.",
  },
  {
    category: "Working together",
    q: "Who will actually work on our account?",
    a: "The strategists in your pitch are the strategists on your account. No junior handoff. You get a named lead, channel specialists and a shared Slack channel.",
  },
  {
    category: "Working together",
    q: "Do you work with our in-house team?",
    a: "Frequently. We can operate as the full function, augment an in-house team, or train and hand over — whichever gets the result faster.",
  },
  {
    category: "Working together",
    q: "Do we own everything you build?",
    a: "Yes. Accounts, creative files, documentation and data warehouses are yours from day one, in your ownership, always.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "SEO" | "Paid Media" | "Strategy" | "Design" | "Analytics";
  date: string;
  readTime: string;
  author: { name: string; role: string };
  featured?: boolean;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "topical-authority-in-2026",
    title: "Topical authority in 2026: what actually still works",
    excerpt: "AI overviews changed the SERP, not the fundamentals. Here is the model we use to plan clusters that still earn clicks.",
    category: "SEO",
    date: "2026-06-18",
    readTime: "9 min",
    author: { name: "Dana Cole", role: "Head of Organic" },
    featured: true,
    body: [
      "Search results changed shape faster in the last eighteen months than in the previous decade. What did not change is the underlying requirement: be the most useful, most credible answer for a defined set of jobs.",
      "We plan clusters around buying jobs rather than keyword volume. A job is something a buyer is trying to accomplish; a keyword is one of many ways they might phrase it. Planning around jobs makes content resilient to interface changes.",
      "The practical test is simple. If an AI overview summarises your page and the reader still has a reason to click through, you have built something with a genuine reason to exist. If not, you wrote a summary.",
    ],
  },
  {
    slug: "creative-volume-is-the-strategy",
    title: "Creative volume is the paid social strategy",
    excerpt: "Targeting is commoditised. The teams winning on Meta and TikTok are the ones shipping more concepts per week.",
    category: "Paid Media",
    date: "2026-05-30",
    readTime: "7 min",
    author: { name: "Marcus Vane", role: "Paid Media Director" },
    featured: true,
    body: [
      "Platform algorithms now do most of the targeting work. The remaining lever with real variance is creative, and creative rewards volume.",
      "We plan monthly around concepts, not assets: a concept is a distinct angle, and each concept generates variations. Ten strong concepts beat fifty variations of one.",
      "Measure at the hook level. Most losing ads lose in the first two seconds, and that failure is fixable without reshooting anything.",
    ],
  },
  {
    slug: "server-side-tracking-worth-it",
    title: "Is server-side tracking worth the effort?",
    excerpt: "A candid cost-benefit read on when server-side event collection pays for itself — and when it does not.",
    category: "Analytics",
    date: "2026-05-11",
    readTime: "6 min",
    author: { name: "Ines Roth", role: "Analytics Lead" },
    body: [
      "Server-side tracking improves signal quality, but it is not free. Implementation and maintenance carry real cost.",
      "Our rule of thumb: above roughly $50k monthly media spend, the recovered signal pays for itself within a quarter. Below that, fix the basics first.",
      "Whatever you implement, reconcile it against a warehouse source of truth monthly. Untested pipelines drift quietly.",
    ],
  },
  {
    slug: "designing-for-premium-perception",
    title: "Designing for premium perception",
    excerpt: "Why whitespace, typography and restraint do more for pricing power than any trust badge ever will.",
    category: "Design",
    date: "2026-04-22",
    readTime: "8 min",
    author: { name: "Noor Halabi", role: "Design Director" },
    body: [
      "Premium perception is largely a function of confidence, and confidence in design reads as restraint: fewer elements, more space, sharper type.",
      "Every additional badge, banner and popup subtracts from the impression that you are certain of your value.",
      "The most expensive-looking sites we study share three traits: a tight type scale, generous vertical rhythm and exactly one accent colour.",
    ],
  },
  {
    slug: "the-30-day-diagnostic",
    title: "What a 30-day marketing diagnostic should include",
    excerpt: "The exact checklist we run before recommending a single tactic to a new partner.",
    category: "Strategy",
    date: "2026-04-02",
    readTime: "10 min",
    author: { name: "Elena Vasquez", role: "Managing Partner" },
    body: [
      "A diagnostic exists to answer one question: where is the largest gap between what this business could earn and what it currently earns?",
      "We look at measurement integrity first, then unit economics, then channel performance. In that order, because the later answers are meaningless if the earlier ones are wrong.",
      "The deliverable is a costed roadmap with forecast ranges — not a slide deck of observations.",
    ],
  },
  {
    slug: "cro-programmes-that-compound",
    title: "CRO programmes that compound",
    excerpt: "Most testing programmes stall at test twelve. Here is how to build a learning library that keeps paying.",
    category: "Strategy",
    date: "2026-03-14",
    readTime: "7 min",
    author: { name: "Jonah Pike", role: "CRO Lead" },
    body: [
      "Testing programmes fail for boring reasons: not enough traffic per test, no documented hypotheses and no institutional memory.",
      "Write every hypothesis as a falsifiable statement with an expected effect size. If you cannot state what would disprove it, it is not a hypothesis.",
      "Losing tests are worth as much as winners if you record why they lost. That library is the real asset.",
    ],
  },
];

export const blogCategories = ["All", "SEO", "Paid Media", "Strategy", "Design", "Analytics"] as const;

export const team = [
  { name: "Elena Vasquez", role: "Managing Partner", bio: "18 years across performance and brand. Previously growth lead at two exits." },
  { name: "Marcus Vane", role: "Paid Media Director", bio: "Has managed north of $300M in media across search, social and retail." },
  { name: "Dana Cole", role: "Head of Organic", bio: "Technical SEO specialist. Rebuilt search for three enterprise migrations." },
  { name: "Noor Halabi", role: "Design Director", bio: "Brand systems and interface design for premium consumer and B2B." },
  { name: "Ines Roth", role: "Analytics Lead", bio: "Warehouse-first measurement, incrementality testing and forecasting." },
  { name: "Jonah Pike", role: "CRO Lead", bio: "Experimentation programmes with 600+ tests shipped and documented." },
];

export const values = [
  { title: "Evidence over opinion", text: "Every recommendation arrives with a model, a forecast and the reasoning behind it." },
  { title: "Own the outcome", text: "We measure ourselves on revenue moved, not deliverables shipped." },
  { title: "Say the hard thing", text: "If a plan is wrong we will say so early, even when it costs us scope." },
  { title: "Craft is non-negotiable", text: "Strategy without execution quality is just a document nobody reads." },
];

export const process = [
  { step: "01", title: "Diagnose", text: "Audit, measurement review, unit economics and a costed roadmap in 30 days." },
  { step: "02", title: "Architect", text: "Positioning, channel mix and forecast model agreed before anything is built." },
  { step: "03", title: "Build", text: "Assets, campaigns, pages and pipelines produced by the specialists who designed them." },
  { step: "04", title: "Scale", text: "Weekly optimisation, monthly reviews, quarterly planning against the forecast." },
];

export const industries = [
  "SaaS & Technology",
  "E-commerce & DTC",
  "Professional Services",
  "Healthcare",
  "Finance & Fintech",
  "Real Estate",
  "Manufacturing",
  "Education",
  "Hospitality",
  "Legal",
  "Logistics",
  "Home Services",
];

export const awards = [
  { title: "Agency of the Year", org: "Search Awards", year: "2025" },
  { title: "Best B2B Campaign", org: "Drum Awards", year: "2025" },
  { title: "Top 1% Partner", org: "Google Premier", year: "2026" },
  { title: "Ecommerce Growth", org: "Shopify Plus", year: "2024" },
];

export const certifications = [
  "Google Premier Partner",
  "Meta Business Partner",
  "Shopify Plus Partner",
  "HubSpot Diamond",
  "TikTok Marketing Partner",
  "Klaviyo Master Elite",
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "3,500",
    tagline: "One channel, done properly.",
    features: [
      "Single channel (SEO or paid)",
      "Monthly strategy call",
      "Conversion tracking setup",
      "Live performance dashboard",
      "Email support, 24h response",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: "9,800",
    tagline: "Multi-channel programme with a named team.",
    featured: true,
    features: [
      "Up to three channels",
      "Dedicated strategist + specialists",
      "Creative production included",
      "CRO testing programme",
      "Bi-weekly calls + shared Slack",
      "Quarterly forecast planning",
    ],
    cta: "Scale with Growth",
  },
  {
    name: "Enterprise",
    price: "25,000",
    tagline: "Full growth function, embedded.",
    features: [
      "Unlimited channels",
      "Senior partner oversight",
      "Warehouse-backed measurement",
      "Incrementality testing",
      "In-house team enablement",
      "Custom SLAs and reporting",
      "Board-ready quarterly reviews",
    ],
    cta: "Talk to a partner",
  },
];

export const comparison = [
  { feature: "Channels managed", starter: "1", growth: "Up to 3", enterprise: "Unlimited" },
  { feature: "Dedicated strategist", starter: "—", growth: "Yes", enterprise: "Senior partner" },
  { feature: "Creative production", starter: "Add-on", growth: "Included", enterprise: "Unlimited" },
  { feature: "CRO testing", starter: "—", growth: "2 tests / mo", enterprise: "Continuous" },
  { feature: "Server-side tracking", starter: "—", growth: "Yes", enterprise: "Warehouse-backed" },
  { feature: "Reporting cadence", starter: "Monthly", growth: "Bi-weekly", enterprise: "Weekly + live" },
  { feature: "Response SLA", starter: "24 hours", growth: "8 hours", enterprise: "2 hours" },
];
