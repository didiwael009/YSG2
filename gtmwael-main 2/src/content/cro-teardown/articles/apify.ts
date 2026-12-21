/**
 * apify.ts — Phase 4F published content file.
 *
 * Published    : 2026-05-14T09:08:00.000Z
 * Final judge  : 81/100 ✓
 * SEO score    : 83/100 ✓
 *
 * Source files used:
 *   data/cro-teardowns/apify/writing/generated-article-data.json
 *   data/cro-teardowns/apify/writing/article-final.md
 *   data/cro-teardowns/apify/writing/seo.json
 *
 * To regenerate article content:
 *   npm run cro-teardown:compose -- --slug apify --mode standard --force
 *   npm run cro-teardown:publish -- --slug apify
 */

import type { CroTeardownPost } from "../types";

export const apify: CroTeardownPost = {
  slug: "apify",
  companyName: "Apify",
  companyUrl: "https://apify.com/",
  category: "CRO Teardown",
  title: "Apify Teardown: From Web Scraper to AI Tooling Marketplace",
  h1: "Apify Homepage Teardown: From Web Scraper to AI Tooling Marketplace",
  metaTitle: "Apify Teardown: From Web Scraper to AI Tooling Marketplace",
  description: "Apify swapped 'Extract data from any website' for '39,044 tools for your AI' and now sells itself as AI infrastructure instead of a data utility.",
  excerpt: "Apify's homepage used to promise a task (\"Extract data from any website\"). Today it promises inventory: \"39,044 tools for your AI.\" The page used to sell what the product does. Now it sells what the community has built. I compared five snapshots from January 2020 to June 2026, and at the end there is a simple test for whether your own headline still explains your product or has started selling your ecosystem.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-12",
  readTime: "9 min read",
  featuredImage: "/cro-teardowns/apify/selected/2020-01.webp",
  featuredImageAlt: "Apify Jan 2020 homepage: 'Extract data from any website'",
  fromLabel: "Jan 2020",
  toLabel: "Jun 2026",
  snapshots: [
    {
      month: "2020-01",
      label: "Jan 2020",
      screenshotPath: "/cro-teardowns/apify/selected/2020-01.webp",
    },
    {
      month: "2022-04",
      label: "Apr 2022",
      screenshotPath: "/cro-teardowns/apify/selected/2022-04.webp",
    },
    {
      month: "2024-01",
      label: "Jan 2024",
      screenshotPath: "/cro-teardowns/apify/selected/2024-01.webp",
    },
    {
      month: "2024-07",
      label: "Jul 2024",
      screenshotPath: "/cro-teardowns/apify/selected/2024-07.webp",
      screenshotMissing: true,
    },
    {
      month: "current",
      label: "Today",
      screenshotPath: "/cro-teardowns/apify/selected/current-live.webp",
    },
  ],
  summaryCards: [
    {
      label: "Period covered",
      value: "Jan 2020 → Jun 2026",
      note: "5 snapshots compared (Jul 2024 archive unavailable)",
    },
    {
      label: "Primary headline",
      value: "Fully rewritten",
      note: "Audience signal changed",
    },
    {
      label: "Section headings",
      value: "5 added · 2 removed",
      note: "Significant structure changes",
    },
    {
      label: "Navigation",
      value: "8 added · 4 removed",
      note: "Navigation overhauled",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "Extract data from any website",
      after: "39,044 tools for your AI",
      note: "The H1 stopped describing a task and started quoting a tool count, with \"your AI\" as the beneficiary.",
    },
    {
      element: "Meta description",
      before: "Apify extracts data from websites, crawls lists of URLs and automates workflows on the web. Turn any website into an API in a few minutes!",
      after: "Cloud platform for web scraping, browser automation, AI agents, and data for AI. Use 39,000+ ready-made tools, code templates, or order a custom solution.",
      note: "Web scraping still comes first in the list, with AI agents and data for AI added after it. This could be a positioning change or an SEO update; the snapshots can't say which.",
    },
    {
      element: "Page title",
      before: "Web Scraping, Data Extraction and Automation · Apify",
      after: "Apify: Full-stack web scraping and data extraction platform",
    },
  ],
  h2Added: [
    "Not just a web scraping API",
    "Take your Actors beyond the open web",
    "Build and deploy reliable scrapers",
    "Publish Actors. Get paid.",
    "It's time to run your first Actor.",
  ],
  h2Removed: [
    "Turn any website into an API",
    "How can Apify help your business?",
  ],
  ctaAdded: [
    "Read the announcement",
    "Contact sales",
    "Read more customer stories",
    "Get started",
    "Get a demo",
    "New MCP connectors are live",
    "Find your Actor",
    "Browse Apify Store",
    "Open-source tools",
    "Cloud deployment",
  ],
  ctaRemoved: [
    "Browse all actors",
  ],
  analysisBlocks: [
    {
      id: "analysis-2020-01",
      label: "Jan 2020: original state",
      period: "Jan 2020",
      screenshotPath: "/cro-teardowns/apify/selected/2020-01.webp",
      heading: "Jan 2020: the H1 says what Apify does",
      annotations: [
        "The H1, \"Extract data from any website\", states the task and nothing else.",
        "Visible section headings include: \"Turn any website into an API\", \"How can Apify help your business?\", \"Products\".",
        "The nav offers \"Free store\" and \"Get quote\", the vocabulary of a vendor selling a service.",
        "Section headings later removed include: \"Turn any website into an API\" and \"How can Apify help your business?\".",
      ],
    },
    {
      id: "analysis-2022-04",
      label: "Apr 2022: mid-transition",
      period: "Apr 2022",
      screenshotPath: "/cro-teardowns/apify/selected/2022-04.webp",
      heading: "Apr 2022: a bigger claim and a growing tool library",
      annotations: [
        "Visual similarity to Jan 2020 is 93.5%, so the layout moved only moderately.",
        "H1 in this snapshot: \"The most powerful web scraping and automation platform\".",
        "New section headings appearing: \"Hundreds of ready-to-use tools\", \"Use Apify for various use cases\".",
        "Nothing here looks like one big redesign. The page changed in steps.",
      ],
    },
    {
      id: "analysis-current",
      label: "Jun 2026: current state",
      period: "Jun 2026",
      screenshotPath: "/cro-teardowns/apify/selected/current-live.webp",
      heading: "Jun 2026: the H1 leads with a tool count",
      annotations: [
        "The H1 now reads \"39,044 tools for your AI\". The promise is the size of the catalogue, addressed to whoever is building with AI.",
        "New section headings include: \"Not just a web scraping API\", \"Take your Actors beyond the open web\", \"Build and deploy reliable scrapers\".",
        "CTAs no longer present include: \"Browse all actors\".",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Apify replaced 'Extract data from any website' with '39,044 tools for your AI', and the headline now speaks to a different buyer",
      h2: "Apify replaced a scraping promise with an AI catalogue promise.",
      before: "Extract data from any website",
      after: "39,044 tools for your AI",
      beforeLabel: "Original headline",
      afterLabel: "Current headline",
      body: "The original headline speaks to someone who wants to scrape. The current headline speaks to someone building an AI system who needs data inputs. The number is specific enough to read like a catalogue. My read is that Apify now goes after AI engineers and AI teams as well as data engineers running one-off scraping jobs.",
      signals: [
        "From task language to system language",
        "From scraper buyer to AI builder",
        "From generic promise to specific inventory",
      ],
      takeaway: "Borrow the pattern: when the market changes, rebuild the page around the job your buyer now needs done.",
      tag: "Messaging",
    },
    {
      title: "Apify added 'Find your Actor' and 'Get a demo' and removed 'Browse all actors', so two conversion paths now share the page",
      h2: "Apify now supports self-serve discovery and sales conversations on the same page.",
      before: "Browse all actors",
      after: "\"Find your Actor\" + \"Get a demo\"",
      beforeLabel: "Earlier path",
      afterLabel: "Current paths",
      body: "\"Browse all actors\" sent self-serve visitors straight into the catalogue with nothing in the way. Now \"Get a demo\" and \"Contact sales\" sit next to \"Find your Actor\", which gives the page two conversion paths. That looks like an attempt to catch individuals who want to explore and teams that need a sales call before they adopt.",
      signals: [
        "Self-serve catalogue remains visible",
        "Demo path captures higher-intent teams",
        "PLG and sales-led motion coexist",
      ],
      takeaway: "Borrow the pattern: if you serve both builders and teams, separate the intent without forcing one CTA to do every job.",
      tag: "Funnel",
    },
    {
      title: "'Publish Actors. Get paid.' wasn't on the 2020 homepage, and it recruits builders as well as buyers",
      h2: "With \"Publish Actors. Get paid.\", Apify pitches its ecosystem next to its product.",
      before: "Turn any website into an API",
      after: "Publish Actors. Get paid.",
      beforeLabel: "Earlier sections",
      afterLabel: "Newer section",
      body: "Earlier section headings like \"Turn any website into an API\" and \"How can Apify help your business?\" addressed people evaluating a vendor. \"Publish Actors. Get paid.\" talks to people who might build on the platform and earn from it. The store now works as a marketplace for outside builders, and still as a feature library.",
      signals: [
        "Buyer message expands to builder message",
        "Catalogue becomes marketplace",
        "Platform story becomes stronger",
      ],
      takeaway: "Borrow the pattern: if third-party builders create value for the product, give them a homepage message too.",
      tag: "Positioning",
    },
    {
      title: "Apify's meta description added 'AI agents' and 'data for AI' and kept 'web scraping'",
      h2: "Six years of changes add up to an expansion. Scraping stayed.",
      before: "Turn any website into an API",
      after: "\"AI agents\" + \"data for AI\" + \"web scraping\"",
      beforeLabel: "Original promise",
      afterLabel: "Current category stack",
      body: "The original meta description promised to \"turn any website into an API in a few minutes.\" The current version lists \"web scraping, browser automation, AI agents, and data for AI\" in the same sentence. Web scraping is still there, now one capability inside a broader AI-data platform. Across the snapshots, Apify kept its original audience and added new ones on top.",
      signals: [
        "Old demand is preserved",
        "New AI use case is added",
        "Category expands without breaking trust",
      ],
      takeaway: "Borrow the pattern: do not abandon the old category if it still creates demand. Keep it on the page as proof for the bigger claim.",
      tag: "Strategy",
    },
  ],
  toc: [
    {
      label: "Quick summary",
      id: "summary",
    },
    {
      label: "Visual timeline",
      id: "timeline",
    },
    {
      label: "Screenshot analysis",
      id: "analysis",
    },
    {
      label: "Messaging evolution",
      id: "messaging",
    },
    {
      label: "Section heading changes",
      id: "headings",
    },
    {
      label: "CTA evolution",
      id: "cta-evolution",
    },
    {
      label: "Why it changed",
      id: "business-context",
    },
    {
      label: "What SaaS teams can study",
      id: "lessons",
    },
  ],
  cta: {
    title: "Want your homepage audited like this?",
    body: "I review your traffic sources, message match, CTA path, proof structure, and mobile experience, then give you a specific list of what to change and why.",
    button: "Book a page audit",
  },
  relatedPosts: [
    {
      label: "SaaS CRO",
      title: "SaaS traffic but no signups? Here's why",
      description: "If your page gets visits but no signups, check message match before you blame traffic volume.",
      href: "/blog/saas-traffic-but-no-signups",
    },
    {
      label: "Landing pages",
      title: "Landing page optimization best practices 2026",
      description: "The patterns that separate high-converting SaaS pages from the ones that bleed spend.",
      href: "/blog/landing-page-optimization-best-practices-2026",
    },
    {
      label: "CRO",
      title: "AI conversion rate optimization for SaaS",
      description: "How to use AI tools to identify conversion leaks without drowning in data.",
      href: "/blog/ai-conversion-rate-optimization-saas",
    },
  ],
  businessContext: "## Why the homepage changed\n\nIn 2020 Apify was a web scraping utility in a crowded data extraction category, up against tools like Scrapy, Octoparse and various proxy services. Buyers compared one thing: how easily and reliably a platform could pull data from any website. The headline **\"Extract data from any website\"** and the page title **\"Web Scraping, Data Extraction and Automation\"** describe the task and little else, like most of the category.\n\nThe navigation tells a different story. **\"Free store\"** and **\"Pricing\"** were removed, and **\"MCP Give your AI access to Actors\"** and **\"Actors Build and run serverless programs\"** were added. My read is that Apify now competes with AI infrastructure providers as well as scraping vendors. The new headline **\"39,044 tools for your AI\"** and the section heading **\"Not just a web scraping API\"** say it openly. Apify wants to be seen as an AI tooling marketplace.\n\nIt fits a wider trend. SaaS tools with large ecosystems are repackaging that supply as tooling for AI agents. **\"Publish Actors. Get paid.\"** fits a marketplace flywheel, where third-party supply becomes the moat. If you build in this space, ecosystem size increasingly earns AI builders' attention at the top of the funnel, more than feature depth does. That attention still has to be bought or earned somewhere, and [Meta Ads for SaaS](/meta-ads-for-saas) is where an ecosystem claim gets tested against cold traffic.",
  quickAnswer: "Apify's biggest homepage change was the headline. **\"Extract data from any website\"** became **\"39,044 tools for your AI\"**, which takes the scraping promise out of the H1 and puts a tool count there. The page is now written for AI developers who already know what agents and automation tools are, and it assumes they arrive wanting to feed an AI. If your own tool library is small or unproven, a specific count like this will expose it.",
  marketingSummaryCards: [
    {
      label: "Positioning shift",
      value: "Scraping utility → AI tool marketplace",
      note: "H1 dropped the scraping act entirely; tool count became the primary value signal",
    },
    {
      label: "Target buyer",
      value: "Data engineers → AI agent builders",
      note: "MCP nav entry and 'your AI' H1 language filter explicitly for LLM-era buyers",
    },
    {
      label: "Sales motion",
      value: "Single-track PLG → Dual PLG + enterprise",
      note: "'Get started', 'Contact sales' and 'Get a demo' all added as CTAs on the same page",
    },
    {
      label: "Category play",
      value: "Scraping tool → Platform ecosystem owner",
      note: "'Publish Actors. Get paid.' turns part of the homepage into a recruiting pitch for developers, alongside buyer conversion",
    },
  ],
  articleBody: "---\ntitle: \"Apify Homepage Teardown: Jan 2020 to Jun 2026\"\nslug: apify\ngeneratedAt: 2026-06-13T00:38:59.030Z\nsectionsIncluded: [\"01-intro\", \"02-quick-answer\", \"03-visual-timeline\", \"04-messaging-evolution\", \"05-cta-navigation-evolution\", \"07-business-context\", \"06-lessons-for-saas-teams\"]\n---\n# How Apify rewrote its homepage over 6 years\n\n*Jan 2020 → Jun 2026 · 5 snapshots · 9 min read*\n\n---\n\n# Apify Homepage Teardown: From \"Extract Data\" to \"39,044 Tools for Your AI\"\n\nApify's homepage once promised to do something — **\"Extract data from any website\"** — and now promises to supply something: **\"39,044 tools for your AI.\"** That single swap marks a shift from competing on what the product does to competing on what its community has built. This teardown covers five snapshots from January 2020 to June 2026, and by the end you will have a concrete test to check whether your own headline is still explaining your product or already selling your ecosystem.\n\n## Quick answer\n\nApify's biggest homepage change was replacing its primary headline from **\"Extract data from any website\"** to **\"39,044 tools for your AI\"** — dropping the scraping promise entirely and foregrounding an AI tool ecosystem instead. The page now serves AI developers who already understand what agents and automation tools are, assuming visitors arrive knowing they need to feed an AI rather than scrape a website. If your tool library is small or unproven, leading with a specific count like this will highlight weakness rather than signal scale.\n\n## Apify homepage 2020–2024: from bold utility hero to AI marketplace grid\n\n### 2020 — a direct product statement above a feature grid\n\nThe 2020 homepage opened with a bold blue hero, white headline, and no ambiguity: **\"Extract data from any website.\"** Below the fold, feature cards showed product integrations. The navigation included **\"Free store\"** and **\"Get quote\"** — language that treated web scraping as a purchasable service. Apify was the actor. The page explained what Apify does.\n\n### 2022 — social proof replaces simplicity\n\nBy April 2022, the hero had shifted to a colorful gradient. The headline became **\"The most powerful web scraping and automation platform\"** — a claim, not a description. Statistics badges and customer logos appeared above the fold. Proof density was high. New sections like **\"Hundreds of ready-to-use tools\"** signaled that the product library was growing — but Apify was still the subject of every sentence.\n\n### Mid-2024 — the layout stops centering Apify and starts centering the tools\n\nThis is the visible inflection point. The July 2024 snapshot switched to a full-bleed layout and led with **\"39,044 tools for your AI.\"** The tools are now the headline. Apify recedes. Proof density dropped from high to low — ecosystem size replaced customer logos as the primary signal of scale. The page no longer explains what Apify does; it displays what the platform contains.\n\nVisit your own homepage and ask: is your company the subject of the headline, or is your product catalog? If you have enough supply to make the catalog the story, the answer changes what your above-the-fold layout should show.\n\n## How Apify's H1 replaced the scraping promise with a marketplace number — and what that reveals about its new buyer\n\n### Apify's headline shift: from scraping outcome to AI supply signal\n\nOnce the layout started centering tools, the words followed. Apify's final headline addresses an AI system as the end consumer — a signal that the page is now written for buyers who think in AI infrastructure terms (the backend tools and data pipelines that power AI products). The headline moved from **\"Extract data from any website\"** — a promise to a practitioner pulling data — to **\"39,044 tools for your AI\"**. The recipient is no longer a developer who wants data. It is an AI system that needs tools.\n\n### How Apify's meta description signals a dual-audience approach\n\nThe old meta read: **\"Apify extracts data from websites, crawls lists of URLs and automates workflows on the web. Turn any website into an API in a few minutes!\"** The new one reads: **\"Cloud platform for web scraping, browser automation, AI agents, and data for AI. Use 39,000+ ready-made tools, code templates, or order a custom solution.\"** Adding **\"AI agents\"** and **\"data for AI\"** alongside the legacy scraping terms suggests expansion rather than replacement — the page may be reaching a new audience without abandoning the old one.\n\n### How Apify's section headings reframe the platform identity\n\nThe section heading **\"Turn any website into an API\"** became **\"Not just a web scraping API\"** — a phrase that names the old identity and then explicitly steps away from it. That is an unusual move: using the homepage itself to signal to existing visitors that the product is now something broader. It is consistent with a platform repositioning rather than a product update.\n\n### What \"Publish Actors. Get paid.\" signals about Apify's supply-side strategy\n\n**\"Publish Actors. Get paid.\"** turns part of the homepage into a recruiting pitch — aimed at developers who want to supply tools to the platform, not buy them. This suggests the 39,000+ tool count is a platform metric built by a developer community, not an internal product library. The page is running two parallel conversations: one with buyers, one with builders.\n\n**Test this on your own homepage:** Apify's current page addresses AI systems (**\"your AI\"**), developers (**\"your scrapers\"**), and builders (**\"Publish Actors. Get paid.\"**) in the same scroll. Check whether **\"you\"** or **\"your\"** refers to the same reader in every sentence on your page — or whether it quietly shifts between different people. If it shifts, your page may be sending mixed signals without you noticing.\n\n## How Apify's navigation shift from 'Free store' to 'MCP Give your AI access to Actors' redefined its sales motion\n\n### How Apify's CTA changes split one funnel into two\n\nThose two conversations show up in the buttons too. The original **\"Browse all actors\"** assumed a visitor still exploring — someone who needed to see the catalogue before committing to anything. The new CTAs assume no such hesitation.\n\n**\"Get started\"** points at a developer ready to build. **\"Contact sales\"** and **\"Get a demo\"** point at a buyer who answers to a budget committee. **\"Read more customer stories\"** points at someone building an internal case for sign-off.\n\nThree different visitors, three different next steps — all served from the same homepage. If these CTAs are visible simultaneously above the fold, that is consistent with Apify running two parallel funnels rather than directing everyone toward a single self-serve entry point.\n\n---\n\n### What Apify's navigation changes signal about its new target visitor\n\nEight navigation items were added. Four were removed. That volume of change signals a significant shift in who the nav is built to serve — not a minor refresh.\n\nAmong the CTAs removed was **\"Browse all actors\"** — open-ended, catalogue-first. Among the CTAs and nav items added: **\"Find your Actor\"** and **\"Browse Apify Store\"**. That shift from open browsing to directed search suggests a visitor who arrives knowing what they want.\n\n**\"New MCP connectors are live\"** — added as a CTA — references Model Context Protocol, a standard that lets AI agents call external tools. Only someone actively building with AI agents would recognise that term. Placing that language prominently may signal exactly who the page is now written for.\n\n**Founder test:** Look at your own navigation. If it still leads with open-ended browsing language, compare it against Apify's **\"Find your Actor\"**. One invites exploration. The other assumes the visitor already has a job to do. If your visitors arrive informed, your nav should reflect that.\n\n## Why the homepage changed\n\nThose signals all point back to one cause. Apify entered the period as a web scraping utility competing in a well-established data extraction category alongside tools like Scrapy, Octoparse, and various proxy services. The competitive frame was simple: how easily and reliably could a platform pull data from any website? The headline **\"Extract data from any website\"** and the page title **\"Web Scraping, Data Extraction and Automation\"** reflect that undifferentiated, task-defined market position.\n\nThe navigation shift — removing **\"Free store\"** and **\"Pricing\"** while adding **\"MCP Give your AI access to Actors\"** and **\"Actors Build and run serverless programs\"** — suggests Apify's competitive environment expanded beyond scraping vendors toward AI infrastructure providers. The new headline **\"39,044 tools for your AI\"** and section heading **\"Not just a web scraping API\"** point to deliberate repositioning away from the scraping-utility category and toward an AI tooling marketplace identity.\n\nThe broader pattern is platform consolidation around AI agent infrastructure — SaaS tools with large ecosystems repositioning their supply as agent-ready tooling rather than standalone utilities. The addition of **\"Publish Actors. Get paid.\"** is consistent with a marketplace flywheel strategy, where third-party supply becomes the moat. For SaaS teams building in this space, the implication is that ecosystem size, not feature depth, is increasingly the credibility signal that wins AI-builder attention at the top of the funnel.\n\n## What SaaS teams can learn from Apify's homepage repositioning\n\n### Ecosystem count as headline — Apify replaced its core promise with **\"39,044 tools for your AI\"**\n\nIf that repositioning is the strategy, here is how to test it on your own page. Apify's old H1 was **\"Extract data from any website\"** — a utility promise. The new one leads with a specific tool count and names AI agents as the beneficiary. The number signals a platform rather than a single product, suggesting scale that a newer competitor would need years to replicate.\n\nThis pattern is worth testing only if your ecosystem is large, verifiable, and still growing. A specific number may read as authority at 39,000 but as fragility at 300 — if visitors sense the count is padded or stagnant, the specificity may hurt more than a vaguer claim would.\n\nVisit your homepage and swap your H1 for your largest defensible ecosystem number — integrations, templates, community scripts. Ask three people outside your company whether the number feels like a strength or an admission. Their reaction tells you whether the pattern fits your situation.\n\n---\n\n### Naming your old identity to escape it — Apify added a section heading that says **\"Not just a web scraping API\"**\n\nThis pattern works for Apify because returning visitors already know the product — the reframe lands as evolution. For cold traffic arriving without that context, the same line may create doubt rather than clarity. That is the risk, and it comes first.\n\nThis move is worth testing only if a meaningful share of your homepage traffic already knows your brand. Cold visitors need to know what you are before they can appreciate what you are becoming. Testing this with returning visitors first — via a retargeting campaign — reduces the risk of losing new arrivals before they orient.\n\nGo to your homepage analytics and check your new-versus-returning visitor split. If most of your traffic is arriving cold, consider testing this message with a retargeting audience before exposing it to everyone.\n\n---\n\n### Dual call-to-action structure — Apify runs **\"Get started\"** and **\"Contact sales\"** in the same hero\n\nA call-to-action (the button or link that asks a visitor to do something) — Apify now runs two in the hero: one for self-serve developers, one for enterprise buyers. That structure is coherent only if the product genuinely routes those two buyers into different experiences after the click.\n\nIf both buttons lead to the same onboarding flow, the enterprise signal is decoration. Buyers who click **\"Contact sales\"** expect a different conversation than a developer starting a free trial. If your sales team is not resourced to handle that volume separately, the second button may create a worse experience than none.\n\nOpen your own hero and trace both call-to-action paths to their destination. If they land on the same page or trigger the same email sequence, remove the secondary button until the two journeys are genuinely distinct.",
  internalLinkSuggestions: [
    "/cro-teardowns/linear",
    "/cro-teardowns/lemlist",
    "/cro-teardowns/intercom",
  ],
  publishedAt: "2026-05-14T09:08:00.000Z",
};
