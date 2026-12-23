/**
 * clay.ts — Phase 4F published content file.
 *
 * Published    : 2026-02-09T10:10:00.000Z
 * Final judge  : 92/100 ✓
 * SEO score    : 84/100 ✓
 *
 * Source files used:
 *   data/cro-teardowns/clay/writing/generated-article-data.json
 *   data/cro-teardowns/clay/writing/article-final.md
 *   data/cro-teardowns/clay/writing/seo.json
 *
 * To regenerate article content:
 *   npm run cro-teardown:compose -- --slug clay --mode standard --force
 *   npm run cro-teardown:publish -- --slug clay
 */

import type { CroTeardownPost } from "../types";

export const clay: CroTeardownPost = {
  slug: "clay",
  companyName: "Clay",
  companyUrl: "https://www.clay.com",
  category: "CRO Teardown",
  title: "Clay Homepage Teardown: CRO Analysis & Screenshots 2021–2026",
  h1: "Clay Homepage Teardown: From 'This Spreadsheet Fills Itself' to GTM Data Platform",
  metaTitle: "Clay Homepage Teardown: CRO Analysis & Screenshots 2021–2026",
  description: "Clay homepage CRO teardown with screenshots from 2021 to 2026. How the hero moved from \"This spreadsheet fills itself\" to GTM data platform messaging.",
  excerpt: "Between July 2021 and June 2026, Clay replaced its product mechanism headline, \"This spreadsheet fills itself.\", with a go-to-market message: \"Go to market with unique data\", followed by \"and the ability to act on it.\" The 2021 hero offered \"Watch video\" and \"Request access\", and the page invited visitors to join a free beta. Today the hero button is \"Start building for free\", and the header shows \"Get a demo\" and \"Start free trial\". This teardown walks through the messaging, navigation, and funnel changes, and when a similar shift makes sense for your own product.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-09",
  readTime: "9 min read",
  featuredImage: "/cro-teardowns/clay/selected/2021-07.webp",
  featuredImageAlt: "Clay homepage Jul 2021 with the hero headline 'This spreadsheet fills itself.' and Watch video and Request access buttons",
  fromLabel: "Jul 2021",
  toLabel: "Jun 2026",
  snapshots: [
    {
      month: "2021-07",
      label: "Jul 2021",
      screenshotPath: "/cro-teardowns/clay/selected/2021-07.webp",
    },
    {
      month: "2024-07",
      label: "Jul 2024",
      screenshotPath: "/cro-teardowns/clay/selected/2024-07.webp",
    },
    {
      month: "2025-01",
      label: "Jan 2025",
      screenshotPath: "/cro-teardowns/clay/selected/2025-01.webp",
    },
    {
      month: "2026-01",
      label: "Jan 2026",
      screenshotPath: "/cro-teardowns/clay/selected/2026-01.webp",
    },
    {
      month: "current",
      label: "Today",
      screenshotPath: "/cro-teardowns/clay/selected/current-live.webp",
    },
  ],
  summaryCards: [
    {
      label: "Period covered",
      value: "Jul 2021 → Jun 2026",
      note: "5 visual snapshots compared",
    },
    {
      label: "Primary headline",
      value: "Fully rewritten",
      note: "Audience signal changed",
    },
    {
      label: "Section headings",
      value: "All replaced",
      note: "No 2021 section heading remains today",
    },
    {
      label: "Navigation",
      value: "Rebuilt",
      note: "Template use-case links gone, Use Cases and Solutions menus added",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "This spreadsheet fills itself.",
      after: "Go to market with unique data — and the ability to act on it",
      note: "This change can be read as a deliberate update to the primary value proposition frame. No confirmed strategy is implied.",
    },
    {
      element: "Meta description",
      before: "No more million tab opening and manual copy pasting. Automate your prospecting, enrich your customers, and unify your customer data. Fast.",
      after: "Access 150+ premium data sources and AI research agents in one platform, then automate growth workflows to turn insights into revenue.",
      note: "Both versions run 21 words. The new one drops the pain-point opening and leads with data sources and AI agents.",
    },
    {
      element: "Page title",
      before: "Clay | This spreadsheet fills itself",
      after: "Clay | Go to market with unique data—and the ability to act on it",
    },
  ],
  h2Added: [
    "Every GTM data point imaginable, in one place",
    "AI that’s contextual, consistent, and scalable",
    "Orchestrate and act on your data, at scale",
    "Turn data into action with flexible, iterable workflows",
    "Backed by enterprise-grade security and scale",
    "What our customers say about us...",
    "Turn your growth ideas into reality today",
    "Go to market with unique data—and the ability to act on it",
  ],
  h2Removed: [
    "This spreadsheet fills itself.",
    "Hear from our users — Finding customers",
    "Pulling structured data from any website as easily as copy paste.",
    "Flexible beyond your wildest dreams.",
    "Some things we're thinking about",
    "Get started today",
  ],
  ctaAdded: [
    "Get a demo",
    "Start free trial",
    "Sign up",
    "Start building for free",
    "Read case study",
    "Read more about Clay Enterprise",
    "Contact us",
  ],
  ctaRemoved: [
    "Request access",
    "Watch video 3 min",
    "Get template->",
    "Explore documentation->",
    "About the technology ->",
    "Chat with us",
  ],
  analysisBlocks: [
    {
      id: "analysis-2021-07",
      label: "Jul 2021 — original state",
      period: "Jul 2021",
      screenshotPath: "/cro-teardowns/clay/selected/2021-07.webp",
      heading: "The original: product-led messaging",
      annotations: [
        "Hero headline reads: \"This spreadsheet fills itself.\" The buttons below it are \"Watch video 3 min\" and \"Request access\".",
        "Visible section headings include: \"This spreadsheet fills itself.\", \"Why Clay?\", \"Hear from our users — Finding customers\".",
        "Navigation includes: \"All templates\", \"Find new customers\", \"Prioritize inbound leads\", \"Understand your communities\" — product category framing.",
        "Section headings later removed include: \"This spreadsheet fills itself.\" and \"Hear from our users — Finding customers\".",
      ],
    },
    {
      id: "analysis-2025-01",
      label: "Jan 2025 — mid-transition",
      period: "Jan 2025",
      screenshotPath: "/cro-teardowns/clay/selected/2025-01.webp",
      heading: "Mid-period: signs of a structural shift",
      annotations: [
        "The hero button is \"Start building for free\". The header shows \"Get a demo\" as a text link and \"Sign up\" as the dark button.",
        "H1 in this snapshot: \"Go to market with unique data—and the ability to act on it\".",
        "New section headings appearing: \"Boost your enrichment coverage—including unique data your competitors miss\", \"Turn data into action with flexible, iterable workflows\".",
        "Six months earlier, in Jul 2024, the headline was different: \"Scale personalized outreach with better data enrichment\".",
      ],
    },
    {
      id: "analysis-current",
      label: "Jun 2026 — current state",
      period: "Jun 2026",
      screenshotPath: "/cro-teardowns/clay/selected/current-live.webp",
      heading: "Today: updated positioning",
      annotations: [
        "H1 now reads: \"Go to market with unique data — and the ability to act on it\" — updated value proposition.",
        "New section headings include: \"Every GTM data point imaginable, in one place\", \"AI that’s contextual, consistent, and scalable\", \"Orchestrate and act on your data, at scale\".",
        "CTAs no longer present include: \"Request access\", \"Watch video 3 min\", \"Get template->\".",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Clay replaced \"This spreadsheet fills itself\" with a GTM workflow promise",
      body: "The original H1 **\"This spreadsheet fills itself\"** positioned Clay as a productivity tool. The new headline **\"Go to market with unique data — and the ability to act on it\"** shifts the frame to go-to-market strategy execution. This suggests Clay is moving upmarket — targeting teams who buy workflow platforms, not individuals looking for a clever spreadsheet hack.",
      tag: "Positioning",
    },
    {
      title: "Clay dropped template use-case links like \"Find new customers\" from its menu",
      body: "The 2021 Templates menu listed \"All templates\", \"Find new customers\", \"Prioritize inbound leads\" and \"Understand your communities\". None of these labels appear on today's page. The header now has Product, Use Cases and Solutions menus. Changelog, About and Jobs links remain. This suggests use cases now get their own menu instead of being taught through templates.",
      tag: "Navigation",
    },
    {
      title: "\"Every GTM data point imaginable\" is a competitive differentiation claim, not a feature list",
      body: "New section headings include \"Every GTM data point imaginable, in one place\" and \"AI that's contextual, consistent, and scalable\". They read as positioning statements more than capability descriptions. The language suggests Clay now stresses data breadth and AI quality over ease of enrichment.",
      tag: "Messaging",
    },
    {
      title: "Clay's meta description swapped a pain-first hook for a feature-first one",
      body: "The old description opened with \"No more million tab opening and manual copy pasting\", a pain-first hook. The new one opens with \"Access 150+ premium data sources and AI research agents in one platform\". Both run 21 words. In January 2025 it said \"100+\", so the number grew over time. This reads as copy for buyers comparing data platforms.",
      tag: "Messaging",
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
      label: "What SaaS teams can study",
      id: "lessons",
    },
  ],
  cta: {
    title: "Want your homepage audited like this?",
    body: "I review your traffic sources, message match, CTA path, proof structure, and mobile experience — then give you a specific list of what to change and why.",
    button: "Book a page audit",
  },
  relatedPosts: [
    {
      label: "SaaS CRO",
      title: "SaaS traffic but no signups? Here's why",
      description: "If your page is getting visits but not converting, the issue is usually message match — not traffic volume.",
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
  businessContext: "## Why Clay retired the \"Get template\" buttons on its homepage\n\nIn July 2021 the page title read \"Clay | This spreadsheet fills itself\". The hero offered \"Watch video\" and \"Request access\", and the page closed with \"Join our Beta. It's free.\" Six \"Get template\" buttons sat in the body. This reads as a page aimed at practitioners who wanted to try a clever tool.\n\nBy January 2025 the headline had become \"Go to market with unique data\", followed by \"and the ability to act on it.\" The page added \"Backed by enterprise-grade security and scale\" and a section on consolidating the GTM stack. The meta description went from \"100+\" premium data sources in January 2025 to \"150+\" by January 2026. This suggests Clay now speaks to teams buying a data platform.\n\nThe current page keeps self-serve paths. \"Start building for free\" is the hero button, and \"Start free trial\" is the dark header button next to \"Get a demo\". The page also links to \"Read more about Clay Enterprise\". For SaaS teams, the lesson is that a sales path can be added next to self-serve paths. Whether those claims survive contact with an evaluating buyer is measurable. A [conversion rate optimisation](/conversion-rate-optimisation-specialist) audit shows which ones the page actually gets credit for.",
  quickAnswer: "Clay replaced its product headline \"This spreadsheet fills itself.\" with a go-to-market message: \"Go to market with unique data\", followed by \"and the ability to act on it.\" The meta description shifted from pain-point language (\"No more million tab opening\") to data platform language (\"Access 150+ premium data sources and AI research agents\"). If your homepage still converts practitioners through templates or self-serve exploration, test this shift on a /enterprise subdomain before replacing your main funnel.",
  articleBody: "---\ntitle: \"Clay Homepage Teardown: Jul 2021 to Jun 2026\"\nslug: clay\ngeneratedAt: 2026-06-10T19:20:17.010Z\nsectionsIncluded: [\"01-intro\", \"02-quick-answer\", \"03-visual-timeline\", \"04-messaging-evolution\", \"05-cta-navigation-evolution\", \"06-lessons-for-saas-teams\"]\n---\n# How Clay rewrote its homepage over 5 years\n\n*Jul 2021 → Jun 2026 · 5 snapshots · 9 min read*\n\n---\n\n# Clay Homepage Teardown: How a Viral Spreadsheet Tool Repositioned as an Enterprise GTM Platform\n\nBetween July 2021 and June 2026, Clay replaced its product mechanism headline — **\"This spreadsheet fills itself\"** — with an outcome-focused platform message: **\"Go to market with unique data — and the ability to act on it.\"** The company removed template exploration CTAs and added **\"Get a demo\"** and **\"Clay Enterprise\"** calls-to-action, signaling a shift from viral self-serve distribution to sales-assisted enterprise conversion. This teardown walks through the messaging, navigation, and funnel changes that accompany a move from individual practitioner tool to department-level data infrastructure — and when that shift makes sense for your own product.\n\n## Quick answer: Clay homepage\n\nClay replaced its viral product headline **\"This spreadsheet fills itself\"** with an outcome-focused platform message: **\"Go to market with unique data — and the ability to act on it.\"** The meta description shifted from pain-point language (\"No more million tab opening\") to data infrastructure positioning (\"Access 150+ premium data sources and AI research agents\"). If your homepage still converts practitioners through templates or self-serve exploration, test this shift on a /enterprise subdomain before replacing your main funnel.\n\n## Clay homepage positioning: how the headline changed from 2021 to 2026\n\nThat headline shift didn't happen overnight — it unfolded across five years.\n\n### What changed\n\nClay's 2021 headline was a single word: **\"Clay\"**. A section heading below explained the function: **\"This spreadsheet fills itself.\"**\n\nThe current headline reads: **\"Go to market with unique data — and the ability to act on it\"**. The self-filling spreadsheet line is gone. So are the section headings **\"Why Clay?\"**, **\"Hear from our users — Finding customers\"**, and **\"Finding customers\"**.\n\n### Why it matters\n\nThe new headline assumes the visitor already knows what Clay does. This is category positioning — when a company stops explaining the category and starts staking a claim within it — and it only works when visitors arrive with that knowledge already in place.\n\nThe page now treats \"go to market with unique data\" as a goal the visitor already has. It no longer explains what data enrichment is or why a spreadsheet would fill itself.\n\n### What it costs\n\nClay removed four section headings that explained the category. If visitors arrive without knowing what data enrichment tools do — for example, from a search for \"spreadsheet automation\" or a referral from a productivity blog — this shift trades education for aspiration.\n\nTest: open your homepage in an incognito tab. Count how many section headings explain what your product does, not what outcome it delivers. If you remove three or more of those headings, you are now targeting visitors who already know the category.\n\n## Clay's audience shift: from solo prospectors to GTM leadership\n\n### Who the old page served\n\nThe 2021 page spoke to individual salespeople and growth practitioners frustrated by repetitive work. The meta description opened with **\"No more million tab opening and manual copy pasting\"** — language for someone doing the work themselves, right now. The headline was just **\"Clay\"**, assuming the visitor already knew what it was or would explore to find out.\n\n### Who the new page serves\n\nThe 2026 page speaks to revenue operations leaders evaluating data infrastructure. The headline now reads **\"Go to market with unique data — and the ability to act on it\"**, positioning Clay as a platform decision, not a productivity hack. The meta description emphasizes **\"150+ premium data sources and AI research agents\"** — vocabulary for someone comparing vendors, not someone looking for a faster way to build a list.\n\n### What this means for the sales process\n\nThe old page assumed the visitor would try Clay immediately — explore templates, request access, watch a demo video. The new page expects a sales conversation first. The primary CTA is now **\"Get a demo\"**, and the navigation includes **\"Clay Enterprise\"** as a destination. The shift suggests Clay now expects longer sales cycles and multi-stakeholder approval. Does your homepage still speak to the person doing the work, or to the person signing the contract?\n\n## Clay's CTA and navigation evolution: from education to commitment\n\n### Clay CTA changes: from \"Request access\" to instant trial\n\nThe primary CTA moved from **\"Request access\"** to **\"Start building for free\"**. Clay removed mid-funnel learning options — **\"Watch video\"**, **\"Explore documentation\"**, and **\"Get template\"** — and added two high-commitment paths: **\"Get a demo\"** and **\"Contact us\"**. The page no longer offers a way to learn without committing.\n\n### Who Clay's new CTA path filters\n\nPeople who need to understand what Clay does before they try it. The old **\"Watch video\"** and **\"Explore documentation\"** buttons served visitors still deciding whether this category of tool fits their workflow. The new CTAs assume you already know you want Clay or a competitor.\n\nYou are choosing which one, not learning what \"enrichment platform\" means.\n\n### Audit your own page: count zero-commitment CTAs\n\nCount how many primary CTAs on your homepage let someone learn without starting a trial or booking a call. Clay removed all of theirs. If your number is also zero and most visitors arrive from non-branded search or cold ads — check your analytics source report — you may be filtering out visitors who convert later after they understand the category.\n\n## Should SaaS companies copy Clay's homepage shift from self-serve to enterprise messaging?\n\n### The Clay homepage pattern: product mechanism to platform positioning\n\nClay replaced a product mechanism headline (**\"This spreadsheet fills itself\"**) with infrastructure positioning (**\"Every GTM data point imaginable, in one place\"**). The pattern is not messaging refinement — it is a complete rewrite of what the page says the product IS, built for a different buyer who already knows what data enrichment means.\n\n### Who should copy Clay's homepage strategy\n\nYou can copy this if your brand already answers \"what does this product do\" before the visitor lands. If your URL completes the category sentence, and if you now sell contracts that individual users cannot authorize, this shift may help you speak to the buyer who controls budget instead of the user who discovered your product first.\n\n### Who should NOT copy Clay's self-serve removal\n\nDo not copy this if practitioners still share your product in Slack channels or post it on Reddit. Clay removed template exploration CTAs and use-case navigation (**\"All templates\"**). If viral adoption still drives your pipeline — when individual employees start using your product without management approval — removing self-serve paths before establishing predictable enterprise sales may cost you the champions inside larger accounts.\n\n### The test before you copy Clay's homepage CTA strategy\n\nOpen your homepage. Count how many CTAs let visitors explore without talking to sales. Clay went from four exploration paths (**\"Request access\"** · **\"Get template\"** · **\"Explore documentation\"** · **\"Watch video\"**) to one (**\"Start building for free\"**). If three out of four of your current CTAs still invite self-serve exploration, you still depend on that motion — and cannot afford to remove it yet.",
  internalLinkSuggestions: [
    "/cro-teardowns/crisp",
    "/cro-teardowns/vercel",
    "/cro-teardowns/shopify",
  ],
  publishedAt: "2026-02-09T10:10:00.000Z",
  dateModified: "2026-12-23",
};
