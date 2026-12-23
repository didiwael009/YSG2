/**
 * lucidya-v2.ts — Skill-grounded teardown (the V2 / "system with CRO skills" style).
 * Evidence: real Wayback captures (2019-07, 2020-07) + verified live screenshot
 * (current-live.webp, captured 2026-06-26). All numbers taken verbatim from the
 * live page — 30 Arabic dialects, 90% sentiment accuracy, 238/207/900% proof.
 * Analysis grounded in CXL 7 Levels, Awareness ladder, category design, VoC.
 */

import type { CroTeardownPost } from "../types";

export const lucidyaV2: CroTeardownPost = {
  slug: "lucidya",
  companyName: "Lucidya",
  companyUrl: "https://www.lucidya.com/",
  category: "CRO Teardown",
  title: "Lucidya Teardown: From Arabic Listening to CX Platform",
  h1: "Lucidya moved from Arabic social listening to a CX platform",
  metaTitle: "Lucidya Teardown: From Arabic Listening to CX Platform",
  description: "How Lucidya moved from an 'Arabic focused social media listening tool' to a 'CX intelligence platform', and why the Arabic focus left the hero.",
  excerpt: "Between 2019 and 2026 Lucidya moved from an \"Arabic Focused Social Media Listening Tool\" to \"the unified, AI-native CX intelligence platform.\" In 2019 the Arabic focus sat in the page title and in a second heading just below the hero. The 2026 hero does not mention Arabic at all. It reads as a trade of a specific wedge for category breadth.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-26",
  readTime: "7 min read",
  featuredImage: "/cro-teardowns/lucidya/selected/2019-07.webp",
  featuredImageAlt: "Lucidya 2019 homepage with the headline Reveal Consumer Insights and a Request Demo button",
  fromLabel: "Jul 2019",
  toLabel: "Jun 2026",
  snapshots: [
    {
      month: "2019-07",
      label: "Jul 2019",
      screenshotPath: "/cro-teardowns/lucidya/selected/2019-07.webp",
    },
    {
      month: "2020-07",
      label: "Jul 2020",
      screenshotPath: "/cro-teardowns/lucidya/selected/2020-07.webp",
    },
    {
      month: "current",
      label: "Jun 2026",
      screenshotPath: "/cro-teardowns/lucidya/selected/current-live.webp",
    },
  ],
  summaryCards: [
    {
      label: "Period covered",
      value: "Jul 2019 → Jun 2026",
      note: "3 snapshots compared",
    },
    {
      label: "Headline awareness level",
      value: "Solution-aware → Unaware",
      note: "Schwartz ladder: lost specificity",
    },
    {
      label: "Moat visibility",
      value: "Headline → near footer",
      note: "'Decode dialect nuances' is now ~7th section",
    },
    {
      label: "Lowest 7-Level score",
      value: "Orientation 2/5",
      note: "12 H2s, no narrative spine",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "Reveal Consumer Insights",
      after: "Turn complex data into clear actions with real-time AI insights",
      note: "Both headlines promise insights. 2019 put the Arabic listening claim in a second heading just below. The 2026 hero does not mention Arabic.",
    },
    {
      element: "Sub-headline",
      before: "Monitor and analyze all tweets, posts and articles about your brand to drive results with consumer insights that matter",
      after: "Monitor conversations, analyze sentiment, engage customers, and unlock insights using the unified, AI-native CX intelligence platform.",
      note: "The scope widens from brand mentions to conversations, sentiment and customer engagement in one platform. It names a category, not a wedge.",
    },
    {
      element: "Primary CTA",
      before: "Request Demo",
      after: "Request a demo · Explore plans",
      note: "Same demo path, plus a self-serve option. 'Request a demo' is filled and reads as primary. 'Explore plans' is outlined, same size.",
    },
  ],
  h2Added: [
    "Built for brands that demand excellence",
    "Our products & services",
  ],
  h2Removed: [],
  ctaAdded: [
    "Explore plans",
    "Contact us",
  ],
  ctaRemoved: [],
  analysisBlocks: [
    {
      id: "analysis-2019",
      label: "Jul 2019 — maximum differentiation",
      period: "Jul 2019",
      screenshotPath: "/cro-teardowns/lucidya/selected/2019-07.webp",
      heading: "Act 1: the wedge sits just below the headline",
      annotations: [
        "Headline: \"Reveal Consumer Insights\". The line \"Arabic Focused Social Media Listening Tool Powered By Artificial Intelligence\" is a second heading lower down. Specific, but not the first thing read.",
        "Proof of the moat: \"Advanced Arabic Text Analysis\", \"historical tweets since 2006\", \"+150M websites, blogs and forums\".",
        "7 Levels, Relevance: the Arabic focus is in the page title and the second heading, so a MENA buyer sees it early.",
      ],
    },
    {
      id: "analysis-2020",
      label: "Jul 2020 — the first step away",
      period: "Jul 2020",
      screenshotPath: "/cro-teardowns/lucidya/selected/2020-07.webp",
      heading: "Act 2: feature → benefit",
      annotations: [
        "Headline: \"Grow Your Brand & ... with Social Insights\". The middle word rotates. A move from feature to outcome.",
        "Widens the audience, but 'Social Insights' reads as a generic claim. First rung where specificity is traded for reach.",
        "Sub-copy still names the tool: 'Lucidya's AI-powered social listening tool', and a line below reads 'listening tool geared towards Arabic brands.'",
      ],
    },
    {
      id: "analysis-current",
      label: "Jun 2026 — category claim, buried moat",
      period: "Jun 2026",
      screenshotPath: "/cro-teardowns/lucidya/selected/current-live.webp",
      heading: "Act 3: a platform headline, no Arabic in the hero",
      annotations: [
        "H1: \"Turn complex data into clear actions with real-time AI insights\" — a parity claim. The sub-head names the category ('unified, AI-native CX intelligence platform'), not the wedge.",
        "Visible proof at the top: a logo row under \"Built for brands that demand excellence\", including NHC, al-dawaa, D360 and tamara.",
        "The hero does not mention Arabic or dialects. Only the top of the 2026 page was captured, so where the Arabic claim sits now is unknown.",
        "Two hero buttons of the same size: \"Request a demo\" (filled) and \"Explore plans\" (outlined). The header adds \"Contact us\" and \"Request a demo\".",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Broadening the category can hide your wedge. Check with buyers first",
      body: "In 2019 Lucidya named its Arabic focus in the page title and in a second heading below the hero. The 2026 hero names a CX intelligence platform and does not mention Arabic. One fix: name the wedge in the hero sub-head. Confirm with customer interviews that buyers are not choosing you for the narrow thing before you hide it.",
      tag: "Positioning",
    },
    {
      title: "Feature, benefit, category: each rung trades specificity for reach",
      body: "2019 paired a benefit (Reveal Consumer Insights) with a feature line (Arabic listening tool). 2020 led with a benefit (Grow Your Brand). 2026 names a category (unified CX intelligence platform). Each step widens the audience and makes the claim less specific. Track conversion at each step. Broader is not automatically better.",
      tag: "Messaging",
    },
    {
      title: "A generic AI headline needs a specific sub-head",
      body: "\"Turn complex data into clear actions with real-time AI insights\" could describe many analytics tools. The sub-head names the category, not what sets Lucidya apart. A visitor learns what it does in five seconds, but not why Lucidya over another tool.",
      tag: "Trust",
    },
    {
      title: "One clear primary CTA, one self-serve option",
      body: "\"Request a demo\" is filled and \"Explore plans\" is outlined, at the same size. The demo reads as the main path, and the header repeats it next to \"Contact us\". Visitors not ready for sales get a second option that does not compete with the first.",
      tag: "Funnel",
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
    title: "Want your homepage scored like this?",
    body: "I run your page through the CXL 7 Levels of Conversion and the awareness ladder, then give you a scored, prioritized list of what to change and why.",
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
  ],
  businessContext: "## How Lucidya moved from a niche tool to a platform\n\n### What the 2019 page said\n\nIn 2019 the Arabic focus was explicit. The page title called Lucidya \"an arabic focused social media analytics and crisis management tool\". A second heading under the hero read \"Arabic Focused Social Media Listening Tool Powered By Artificial Intelligence\", and \"Why Lucidya\" opened with \"Advanced Arabic Text Analysis\".\n\n### What the 2026 hero says\n\nThe 2026 hero describes \"the unified, AI-native CX intelligence platform\" to monitor conversations, analyze sentiment and engage customers. A customer support chat mockup sits beside it, and a logo row follows under \"Built for brands that demand excellence\". This reads as a move toward customer experience teams, beyond social listening.\n\n### The trade-off\n\nThe top of the 2026 page does not mention Arabic. Only the hero was captured, so the rest of the page may still cover it. The headline makes a claim (\"real-time AI insights\") that many tools could make. If Arabic depth is still why buyers pick Lucidya, naming it in the hero sub-head would show it in the first seconds.",
  quickAnswer: "Between 2019 and 2026 Lucidya moved from an \"Arabic Focused Social Media Listening Tool\" to \"the unified, AI-native CX intelligence platform.\" In 2019 the Arabic focus was in the page title and a second heading below the hero. The 2026 hero does not mention it. Lead with the wedge, expand in the sub-head.",
  marketingSummaryCards: [
    {
      label: "Positioning shift",
      value: "Arabic listening tool → AI CX platform",
      note: "2019 called itself an Arabic focused listening tool in a second heading and the page title. The 2026 hero names a unified, AI-native CX intelligence platform",
    },
    {
      label: "Target buyer",
      value: "Brand monitoring → customer engagement",
      note: "2019 hero: 'Monitor and analyze all tweets, posts and articles about your brand'. 2026 hero adds 'engage customers' and shows a customer support chat",
    },
    {
      label: "Moat visibility",
      value: "Second heading → absent from 2026 hero",
      note: "2019 put the Arabic listening line just under the hero. The 2026 hero does not mention Arabic. The rest of the 2026 page was not available",
    },
    {
      label: "Category play",
      value: "Niche label → broad category",
      note: "Reads as a move from a narrow label (Arabic social listening) to a broad one (CX intelligence platform)",
    },
  ],
  publishedAt: "2026-06-26T00:00:00.000Z",
  dateModified: "2026-12-23",
};
