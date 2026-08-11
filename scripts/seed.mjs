/**
 * Seed script — writes initial JSON data files to /data/*.json
 * Run once: node scripts/seed.mjs
 */
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");

await fs.mkdir(DATA_DIR, { recursive: true });

async function write(name, data) {
  const filePath = path.join(DATA_DIR, `${name}.json`);
  // Don't overwrite existing files that already have data
  try {
    const existing = JSON.parse(await fs.readFile(filePath, "utf-8"));
    if (Array.isArray(existing) ? existing.length > 0 : Object.keys(existing).length > 0) {
      console.log(`⏭  ${name}.json already has data — skipping`);
      return;
    }
  } catch {
    // File doesn't exist yet, proceed
  }
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  console.log(`✅  Seeded ${name}.json (${Array.isArray(data) ? data.length + " items" : "object"})`);
}

// ─── Services ─────────────────────────────────────────────────────────────────
await write("services", [
  { slug: "seo", title: "SEO", tagline: "Compound organic growth built on technical rigour and topical authority.", icon: "Search", category: "Performance", description: "We build organic search programmes that compound.", features: ["Technical audit & fix roadmap","Topical authority map","Content production","Digital PR & links"], benefits: ["Rank for commercial-intent terms that actually convert","Reduce paid dependency with a durable organic channel"] },
  { slug: "local-seo", title: "Local SEO", tagline: "Own the map pack in every city you trade in.", icon: "MapPin", category: "Performance", description: "Multi-location visibility engineered end to end.", features: ["GBP optimisation","Citation cleanup","Review engine","Location page build"], benefits: ["Map pack visibility","Higher call and direction volume"] },
  { slug: "technical-seo", title: "Technical SEO", tagline: "Crawl, index, render and Core Web Vitals — solved at the source.", icon: "Settings", category: "Performance", description: "Log-file analysis, render diffing, index bloat control.", features: ["Log-file analysis","Render audit","CWV engineering","Migration support"], benefits: ["Faster indexation","Green Core Web Vitals"] },
  { slug: "google-ads", title: "Google Ads", tagline: "Search, Shopping, PMax and Demand Gen managed to profit, not spend.", icon: "Megaphone", category: "Performance", description: "We manage Google Ads against contribution margin.", features: ["Account rebuild","Offline conversion import","Creative testing","Profit dashboards"], benefits: ["Lower blended CPA","Cleaner attribution signals"] },
  { slug: "meta-ads", title: "Meta Ads", tagline: "Creative-led paid social with a testing engine behind it.", icon: "Share2", category: "Performance", description: "Meta wins on creative volume and signal quality.", features: ["CAPI setup","Creative pipeline","Audience architecture","Incrementality tests"], benefits: ["High-velocity creative testing","Server-side signal quality"] },
  { slug: "tiktok-ads", title: "TikTok Ads", tagline: "Native-first creative that performs, not repurposed TV cuts.", icon: "Video", category: "Performance", description: "In-house creators, hook testing and Spark Ads partnerships.", features: ["Creator sourcing","Hook library","Spark Ads management","Weekly reporting"], benefits: ["Native creative production","Hook-level testing"] },
  { slug: "social-media-marketing", title: "Social Media Marketing", tagline: "Always-on brand presence with a distinct point of view.", icon: "Twitter", category: "Creative", description: "Strategy, calendar, production and community management.", features: ["Channel strategy","Content calendar","Production","Community management"], benefits: ["Consistent brand voice","Owned audience growth"] },
  { slug: "content-marketing", title: "Content Marketing", tagline: "Editorial that earns attention and links, not filler.", icon: "FileText", category: "Creative", description: "Subject-matter interviews, original data and distribution.", features: ["Editorial strategy","Long-form production","Original research","Distribution plan"], benefits: ["Authority in your category","Sales enablement assets"] },
  { slug: "email-marketing", title: "Email Marketing", tagline: "Lifecycle programmes that turn lists into revenue lines.", icon: "Mail", category: "Growth Ops", description: "Segmentation, flows and campaign calendars.", features: ["Flow architecture","Template system","Deliverability audit","Campaign calendar"], benefits: ["Higher repeat revenue","Reactivated dormant lists"] },
  { slug: "marketing-automation", title: "Marketing Automation", tagline: "Your CRM, stack and handoffs — wired to work while you sleep.", icon: "Cpu", category: "Growth Ops", description: "We design the plumbing: lead scoring, routing, enrichment.", features: ["Stack audit","Lifecycle mapping","Automation build","Team enablement"], benefits: ["Faster lead response","Cleaner CRM data"] },
  { slug: "brand-strategy", title: "Brand Strategy", tagline: "Positioning sharp enough to make the media buy cheaper.", icon: "Target", category: "Creative", description: "Category research, positioning, messaging hierarchy and brand codes.", features: ["Category research","Positioning platform","Messaging framework","Brand codes"], benefits: ["Distinct market position","Message consistency"] },
  { slug: "graphic-design", title: "Graphic Design", tagline: "Design systems and campaign assets with a premium finish.", icon: "PenTool", category: "Creative", description: "From pitch decks to OOH, an in-house studio.", features: ["Asset system","Campaign design","Print & OOH","Template kits"], benefits: ["Consistent visual identity","Fast asset turnaround"] },
  { slug: "logo-design", title: "Logo Design", tagline: "Marks built for scale — from favicon to billboard.", icon: "Layers", category: "Creative", description: "Research-led identity design.", features: ["Discovery","Concept routes","Refinement","Brand guidelines"], benefits: ["Distinctive, ownable mark","Full file library"] },
  { slug: "ui-ux-design", title: "UI/UX Design", tagline: "Interfaces designed around the job the user came to do.", icon: "Layout", category: "Build", description: "Research, flows, prototypes and a component library.", features: ["User research","Flows & wireframes","Hi-fi prototype","Component library"], benefits: ["Higher task completion","Fewer support tickets"] },
  { slug: "website-design", title: "Website Design", tagline: "Sites that look expensive and behave even better.", icon: "Monitor", category: "Build", description: "Conversion-first web design with art direction.", features: ["Art direction","Page design","Design system","Handoff"], benefits: ["Premium first impression","Conversion-first structure"] },
  { slug: "website-development", title: "Website Development", tagline: "Fast, accessible, SEO-ready front ends.", icon: "Code2", category: "Build", description: "Modern component-based builds.", features: ["Front-end build","CMS integration","QA & accessibility","Launch support"], benefits: ["Green Core Web Vitals","Accessible markup"] },
  { slug: "landing-pages", title: "Landing Pages", tagline: "Campaign pages shipped in days, tested every week.", icon: "LayoutTemplate", category: "Build", description: "A modular landing page system.", features: ["Modular block library","Page builds","Test plan","Analytics wiring"], benefits: ["Days, not sprints","Built-in A/B testing"] },
  { slug: "shopify-development", title: "Shopify Development", tagline: "Storefronts engineered for AOV and speed.", icon: "ShoppingBag", category: "Build", description: "Theme and headless Shopify builds.", features: ["Theme/headless build","App rationalisation","Checkout optimisation","Speed engineering"], benefits: ["Faster storefronts","Higher AOV"] },
  { slug: "wordpress-development", title: "WordPress Development", tagline: "Enterprise WordPress without the plugin sprawl.", icon: "Globe", category: "Build", description: "Custom block themes, hardened security.", features: ["Block theme build","Migration","Performance tuning","Editor training"], benefits: ["No plugin sprawl","Hardened security"] },
  { slug: "conversion-rate-optimization", title: "Conversion Rate Optimization", tagline: "Structured experimentation that lifts revenue per session.", icon: "TrendingUp", category: "Growth Ops", description: "Research-backed hypotheses, statistically sound tests.", features: ["Conversion research","Test roadmap","Build & QA","Learning library"], benefits: ["More revenue from existing traffic","Evidence over opinion"] },
  { slug: "analytics-reporting", title: "Analytics & Reporting", tagline: "One number everyone trusts, updated daily.", icon: "BarChart3", category: "Growth Ops", description: "Server-side tracking, warehouse-backed modelling.", features: ["Measurement plan","GA4 / server-side setup","Warehouse pipeline","Dashboard suite"], benefits: ["Trustworthy data","Server-side tracking"] },
]);

// ─── Blog ─────────────────────────────────────────────────────────────────────
await write("blog", [
  { slug: "topical-authority-in-2026", title: "Topical authority in 2026: what actually still works", category: "SEO", excerpt: "AI overviews changed the SERP, not the fundamentals. Here is the model we use to plan clusters that still earn clicks.", date: "2026-06-18", readTime: "9 min", author: "Dana Cole" },
  { slug: "creative-volume-is-the-strategy", title: "Creative volume is the paid social strategy", category: "Paid Media", excerpt: "Targeting is commoditised. The teams winning on Meta and TikTok are the ones shipping more concepts per week.", date: "2026-05-30", readTime: "7 min", author: "Marcus Vane" },
  { slug: "server-side-tracking-worth-it", title: "Is server-side tracking worth the effort?", category: "Analytics", excerpt: "A candid cost-benefit read on when server-side event collection pays for itself — and when it does not.", date: "2026-05-11", readTime: "6 min", author: "Ines Roth" },
  { slug: "designing-for-premium-perception", title: "Designing for premium perception", category: "Design", excerpt: "Why whitespace, typography and restraint do more for pricing power than any trust badge ever will.", date: "2026-04-22", readTime: "8 min", author: "Noor Halabi" },
  { slug: "the-30-day-diagnostic", title: "What a 30-day marketing diagnostic should include", category: "Strategy", excerpt: "The exact checklist we run before recommending a single tactic to a new partner.", date: "2026-04-02", readTime: "10 min", author: "Elena Vasquez" },
  { slug: "cro-programmes-that-compound", title: "CRO programmes that compound", category: "Strategy", excerpt: "Most testing programmes stall at test twelve. Here is how to build a learning library that keeps paying.", date: "2026-03-14", readTime: "7 min", author: "Jonah Pike" },
]);

// ─── Portfolio ────────────────────────────────────────────────────────────────
await write("portfolio", [
  { slug: "northwind-organic-engine", title: "The organic engine that replaced a $90k/mo ad budget", client: "Northwind Logistics", year: 2025, category: "SEO", summary: "A technical rebuild plus topical authority programme took Northwind from page three to category leader in 11 months.", stats: ["+412% organic sessions", "-63% cost per lead", "1,284 keywords in top 3"], liveUrl: "https://example.com", before: "Page-three visibility, 41 non-brand keywords, 6.1s LCP", after: "Category leader, 1,284 top-3 keywords, 1.4s LCP" },
  { slug: "lumen-paid-scale", title: "Scaling paid spend 5x while cutting CAC by a third", client: "Lumen & Co", year: 2025, category: "Paid Media", summary: "Server-side signals, a creative testing engine and margin-based bidding unlocked profitable scale.", stats: ["4.8x ROAS", "-34% CAC", "$620k monthly spend"], liveUrl: "https://example.com", before: "2.1x ROAS, single-creative fatigue, broken attribution", after: "4.8x ROAS at 5x spend, 40 creatives/mo, clean CAPI signal" },
  { slug: "vertex-brand-web", title: "A brand and site rebuild that doubled enterprise demos", client: "Vertex Cloud", year: 2024, category: "Web Design", summary: "New positioning, identity system and a conversion-first website.", stats: ["+118% demo requests", "-41% bounce rate", "98 Lighthouse score"], liveUrl: "https://example.com", before: "Generic template, 4.8s load, 0.9% demo conversion", after: "Custom design system, 0.9s load, 2.0% demo conversion" },
  { slug: "saffron-commerce", title: "From marketplace dependence to a $12M DTC channel", client: "Saffron Home", year: 2025, category: "E-commerce", summary: "Headless Shopify rebuild, lifecycle programme and CRO cadence.", stats: ["$12.4M DTC revenue", "+27% AOV", "38% repeat rate"], liveUrl: "https://example.com", before: "82% marketplace revenue, 1.1% CVR, no lifecycle flows", after: "54% DTC revenue, 2.7% CVR, 14 lifecycle flows live" },
  { slug: "halcyon-identity", title: "Repositioning a 30-year-old firm for a new category", client: "Halcyon Partners", year: 2024, category: "Branding", summary: "Category research and a complete identity system.", stats: ["+52% avg deal size", "+96% inbound leads", "3.1x brand recall"], liveUrl: "https://example.com", before: "Undifferentiated positioning, price-led pitches", after: "Owned category language, premium fee structure" },
  { slug: "orbitpay-local", title: "Map-pack dominance across 46 metro areas", client: "OrbitPay", year: 2025, category: "SEO", summary: "A location page system plus review engine.", stats: ["46 cities top-3 map pack", "+284% calls", "+9x review volume"], liveUrl: "https://example.com", before: "9 cities ranking, 3.9 average rating", after: "46 cities in top 3, 4.8 average rating" },
]);

// ─── Case Studies ─────────────────────────────────────────────────────────────
await write("case-studies", [
  { slug: "northwind-logistics", client: "Northwind Logistics", industry: "B2B Logistics", title: "412% organic growth and a 63% lower cost per lead", summary: "Northwind was buying every lead. Eleven months later, organic search became their cheapest and largest pipeline source.", results: ["+412% organic sessions", "-63% cost per lead", "$18.6M qualified pipeline", "1,284 top-3 keywords"], problem: "Northwind depended on paid search for 94% of inbound leads. Rising CPCs pushed cost per qualified lead past $480.", strategy: ["Rebuild technical foundations before publishing a single new page", "Map buyer intent across freight, warehousing and last-mile clusters", "Publish service and location pages against a topical authority model"], outcome: "Organic overtook paid as the primary pipeline source in month nine.", quote: "They rebuilt the foundation first and refused to publish anything until it was right." },
  { slug: "lumen-and-co", client: "Lumen & Co", industry: "Consumer Electronics", title: "5x paid spend at a 34% lower cost of acquisition", summary: "A creative engine and clean measurement let Lumen scale from $124k to $620k monthly media without CAC drift.", results: ["4.8x blended ROAS", "-34% CAC", "$620k monthly spend", "+390% revenue"], problem: "Lumen had plateaued. Attribution was broken after iOS changes, creative refreshed monthly at best.", strategy: ["Rebuild measurement on server-side events and margin-based targets", "Install a weekly creative concept pipeline", "Restructure accounts around incrementality, not last click"], outcome: "Lumen now scales spend monthly with a documented playbook and a creative pipeline that never runs dry.", quote: "The first thing they fixed was our data. Everything else only worked because that came first." },
  { slug: "saffron-home", client: "Saffron Home", industry: "Home & Living", title: "Building a $12.4M direct channel in 18 months", summary: "Headless commerce, lifecycle marketing and relentless CRO reduced marketplace dependence from 82% to 46%.", results: ["$12.4M DTC revenue", "2.7% conversion rate", "+27% AOV", "38% repeat rate"], problem: "Saffron sold beautifully on marketplaces and nowhere else. Margins were thin, customer data belonged to someone else.", strategy: ["Rebuild the storefront headless for speed and merchandising control", "Own the customer relationship through lifecycle email and SMS", "Run a continuous experimentation programme on PDP and checkout"], outcome: "Saffron now launches categories DTC-first and negotiates marketplace terms from a position of strength.", quote: "We stopped renting our customers. That single shift changed the economics of the whole business." },
]);

// ─── Testimonials ─────────────────────────────────────────────────────────────
await write("testimonials", [
  { id: "t1", name: "Dana Whitfield", role: "VP Marketing", company: "Northwind Logistics", text: "Eleven months in, organic is our largest and cheapest pipeline source. Pact Paradox did what three agencies before them promised." },
  { id: "t2", name: "Marcus Feld", role: "Head of Growth", company: "Lumen & Co", text: "They quintupled our spend without moving CAC in the wrong direction. The reporting is the clearest I have seen anywhere." },
  { id: "t3", name: "Priya Raman", role: "Founder", company: "Saffron Home", text: "A genuine partner. They pushed back on ideas that would have cost us money, which is rare and worth a lot." },
  { id: "t4", name: "Elliot Marsh", role: "CMO", company: "Vertex Cloud", text: "The rebrand and site rebuild doubled enterprise demo requests within a quarter. Sales stopped apologising for the website." },
  { id: "t5", name: "Amara Osei", role: "Director of Ecommerce", company: "Halcyon Partners", text: "Strategic, calm and precise. Every recommendation came with a model showing what it was worth." },
  { id: "t6", name: "Tom Bergstrom", role: "Founder", company: "Kite Labs", text: "We went from guessing to knowing. That is the honest summary of working with this team." },
]);

// ─── Pricing ──────────────────────────────────────────────────────────────────
await write("pricing", [
  { id: "p1", name: "Growth", tagline: "One channel, full focus.", price: "3500", features: ["Single channel (SEO or Paid or Email)", "Monthly reporting & calls", "Dedicated strategist", "Slack access", "Forecast model included"], cta: "Start with Growth", featured: false },
  { id: "p2", name: "Scale", tagline: "Multi-channel, one accountable team.", price: "9000", features: ["Up to 3 channels", "Full-funnel measurement setup", "Creative & copy support", "Bi-weekly strategy calls", "Slack access", "Quarterly planning session", "Forecast model included"], cta: "Start with Scale", featured: true },
  { id: "p3", name: "Enterprise", tagline: "The full growth function, under one roof.", price: "22000", features: ["Unlimited channels", "Dedicated cross-functional team", "Weekly executive reporting", "Board-level dashboards", "Custom SLA", "Tech stack audit & implementation", "Forecast model included"], cta: "Book a call", featured: false },
]);

// ─── FAQs ─────────────────────────────────────────────────────────────────────
await write("faqs", [
  { id: "f1", q: "What does a typical engagement look like?", a: "Most partnerships start with a 30-day diagnostic — audit, measurement review and a costed roadmap — then move into a rolling monthly retainer with quarterly planning. Project-only work is available for design and build." },
  { id: "f2", q: "Is there a minimum contract length?", a: "Retainers run on a three-month initial term, then rolling with 30 days' notice. We would rather earn the renewal than lock you in." },
  { id: "f3", q: "How much should we expect to invest?", a: "Retainers begin at $3,500/month for a single channel and typically sit between $9,000 and $25,000/month for multi-channel programmes. Build projects are quoted fixed-scope." },
  { id: "f4", q: "Do you take a percentage of ad spend?", a: "No. Percentage-of-spend models reward us for spending more of your money. We charge a flat management fee so the incentive stays on profit." },
  { id: "f5", q: "When will we see results?", a: "Paid media and CRO usually show movement within 30–60 days. SEO and content programmes compound over 6–12 months. We forecast both at the start so expectations are shared." },
  { id: "f6", q: "Do you guarantee rankings or ROAS?", a: "No credible agency can. We do commit to forecast models, transparent reporting and monthly reviews where we show exactly what moved and why." },
  { id: "f7", q: "Who will actually work on our account?", a: "The strategists in your pitch are the strategists on your account. No junior handoff. You get a named lead, channel specialists and a shared Slack channel." },
  { id: "f8", q: "Do we own everything you build?", a: "Yes. Accounts, creative files, documentation and data warehouses are yours from day one, in your ownership, always." },
]);

// ─── Team ─────────────────────────────────────────────────────────────────────
await write("team", [
  { id: "tm1", name: "Elena Vasquez", role: "Managing Partner", bio: "18 years across performance and brand. Previously growth lead at two exits.", avatar: "", linkedin: "https://linkedin.com" },
  { id: "tm2", name: "Marcus Vane", role: "Paid Media Director", bio: "Has managed north of $300M in media across search, social and retail.", avatar: "", linkedin: "https://linkedin.com" },
  { id: "tm3", name: "Dana Cole", role: "Head of Organic", bio: "Technical SEO specialist. Rebuilt search for three enterprise migrations.", avatar: "", linkedin: "https://linkedin.com" },
  { id: "tm4", name: "Noor Halabi", role: "Design Director", bio: "Brand systems and interface design for premium consumer and B2B.", avatar: "", linkedin: "https://linkedin.com" },
  { id: "tm5", name: "Ines Roth", role: "Analytics Lead", bio: "Warehouse-first measurement and attribution strategy.", avatar: "", linkedin: "https://linkedin.com" },
  { id: "tm6", name: "Jonah Pike", role: "CRO Lead", bio: "Runs the experimentation programme across all client accounts.", avatar: "", linkedin: "https://linkedin.com" },
]);

// ─── Homepage ─────────────────────────────────────────────────────────────────
await write("homepage", {
  awards: ["Best SEO Agency 2025 — Search Awards", "Performance Agency of the Year — Drum Awards"],
  certifications: ["Google Partner", "Meta Business Partner", "HubSpot Solutions Partner"],
  clients: ["NORTHWIND", "Lumen&Co", "VERTEX", "Halcyon", "ORBIT PAY", "Saffron", "MERIDIAN", "Kite Labs"],
  industries: ["B2B SaaS", "E-commerce", "Professional Services", "Consumer Goods", "Fintech", "Healthcare"],
  process: ["Discovery & Audit", "Strategy & Forecast", "Build & Launch", "Optimise & Scale"],
  stats: ["312% Average organic growth in 12 months", "$486M Client revenue influenced", "240+ Brands scaled since 2014", "97% Client retention rate"],
  contact_info: {
    email: "hello@pactparadox.com",
    phone: "+1 (415) 555-0148",
    address: "Suite 1400, 88 Market Row, San Francisco, CA",
    hours: "Mon – Fri · 9:00 – 18:00 PT",
    website: "https://pactparadox.com",
    social: { linkedin: "https://linkedin.com", instagram: "https://instagram.com", twitter: "https://x.com", youtube: "https://youtube.com" },
  },
});

// ─── Empty collections (start blank) ─────────────────────────────────────────
await write("subscribers", []);
await write("submissions", []);

console.log("\n🎉 Seed complete! All data files written to /data/");
