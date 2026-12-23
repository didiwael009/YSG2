/**
 * mailerlite.ts — Phase 4F published content file.
 *
 * Published    : 2026-06-27T07:45:02.797Z
 * Final judge  : 91/100 ✓
 * SEO score    : 87/100 ✓
 *
 * Source files used:
 *   data/cro-teardowns/mailerlite/writing/generated-article-data.json
 *   data/cro-teardowns/mailerlite/writing/article-final.md
 *   data/cro-teardowns/mailerlite/writing/seo.json
 *
 * To regenerate article content:
 *   npm run cro-teardown:compose -- --slug mailerlite --mode standard --force
 *   npm run cro-teardown:publish -- --slug mailerlite
 */

import type { CroTeardownPost } from "../types";

export const mailerlite: CroTeardownPost = {
  slug: "mailerlite",
  companyName: "MailerLite",
  companyUrl: "https://www.mailerlite.com",
  category: "CRO Teardown",
  title: "MailerLite Teardown: From Template Demo to Rotating Headline",
  h1: "MailerLite Homepage Teardown: From a Newsletter Template to a Rotating Headline",
  metaTitle: "MailerLite Teardown: Template Demo to Rotating Headline",
  description: "MailerLite moved from a newsletter template with 'Get forever free account now' to a rotating headline and a 'Keeping it Lite' section.",
  excerpt: "Over about 11 years, MailerLite moved its homepage from a newsletter template with a \"Get forever free account now\" button to a headline with one rotating word: \"Create email marketing your audience will love.\" It keeps \"Lite\" in the brand and has a section called \"Keeping it Lite\". This teardown walks through what changed in the navigation, CTAs, and headings between 2015 and 2026, and what the pattern means if you're running a simple tool that's quietly becoming a suite.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-27",
  readTime: "7 min read",
  featuredImage: "/cro-teardowns/mailerlite/selected/2015-07.webp",
  featuredImageAlt: "MailerLite Jul 2015 homepage with a sample newsletter and a 'Get forever free account now' button",
  fromLabel: "Jul 2015",
  toLabel: "Jan 2026",
  snapshots: [
    {
      month: "2015-07",
      label: "Jul 2015",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2015-07.webp",
    },
    {
      month: "2019-01",
      label: "Jun 2019",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2019-01.webp",
    },
    {
      month: "2022-07",
      label: "Jul 2022",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2022-07.webp",
    },
    {
      month: "2026-01",
      label: "Jan 2026",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2026-01.webp",
    },
  ],
  summaryCards: [
    {
      label: "Period covered",
      value: "Jul 2015 → Jan 2026",
      note: "4 visual snapshots compared",
    },
    {
      label: "Primary headline",
      value: "Fully rewritten",
      note: "Audience signal changed",
    },
    {
      label: "Section headings",
      value: "4 added · 1 removed",
      note: "Significant structure changes",
    },
    {
      label: "Navigation",
      value: "Menu links changed",
      note: "Labels differ between the first and last capture",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "No headline. Sample newsletter with \"Get forever free account now\" button",
      after: "Create email marketing your audience will love (middle words rotate)",
      note: "This change can be read as a deliberate update to the primary value proposition frame. No confirmed strategy is implied.",
    },
  ],
  h2Added: [
    "You're in good company",
    "Customer support is always here to help you",
    "Templates that work",
    "Keeping it Lite",
  ],
  h2Removed: [
    "86,748 happy customers worldwide and growing",
  ],
  ctaAdded: [
    "Watch demo",
    "Read more stories",
    "Explore all templates",
    "This is how we keep it Lite",
  ],
  ctaRemoved: [
    "Get forever free account now",
  ],
  analysisBlocks: [
    {
      id: "analysis-2015-07",
      label: "Jul 2015 — original state",
      period: "Jul 2015",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2015-07.webp",
      heading: "The original: a newsletter template up front",
      annotations: [
        "The hero has no headline. It shows a sample newsletter, \"Coffee Stories\", and a green \"Get forever free account now\" button.",
      ],
    },
    {
      id: "analysis-2019-01",
      label: "Jun 2019: mid-transition",
      period: "Jun 2019",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2019-01.webp",
      heading: "Mid-period: signs of a structural shift",
      annotations: [
        "Jun 2019 hero reads \"Advanced Email Marketing Made Simple\" with one \"Sign up free\" button.",
        "Jul 2022 hero reads \"Create landing pages your audience will love\" with \"Get free 30-day trial to premium features\".",
      ],
    },
    {
      id: "analysis-current",
      label: "Jan 2026 — current state",
      period: "Jan 2026",
      screenshotPath: "/cro-teardowns/mailerlite/selected/2026-01.webp",
      heading: "Today: updated positioning",
      annotations: [
        "The headline reads \"Create email marketing your audience will love\". The middle words rotate through automations, landing pages, signup forms and websites.",
        "Section headings include: \"You're in good company\", \"Customer support is always here to help you\", \"Templates that work\".",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Name your buyer in the nav, not just your product",
      body: "MailerLite's 2026 menu lists \"Solopreneurs\" and \"Small business\" as use cases, next to product categories. The 2015 header showed only Features, Pricing, Support, About us, Gallery and Blog. This signals that who you serve can be as navigable as what you sell. If your product serves two distinct buyer types, an audience-segment nav item may reduce the time a visitor spends searching for their use case.",
      tag: "Navigation",
    },
    {
      title: "Pre-empt the complexity objection with a named section",
      body: "MailerLite's headline now rotates through five things you can create, and the page has a section called \"Keeping it Lite\" with a link, \"This is how we keep it Lite.\" This reads as an on-page answer to \"is this still simple?\" before the visitor has to ask. When your product expands, a named section that restates your core promise may reassure buyers who chose you for simplicity.",
      tag: "Messaging",
    },
    {
      title: "Rotate one phrase instead of listing every product",
      body: "In 2022 the MailerLite headline showed \"Create landing pages your audience will love.\" In 2026 the same sentence shows \"email marketing\", and the phrase rotates through automations, signup forms and websites. One short sentence covers several products without becoming a list. If your product does many things, a rotating phrase keeps the headline readable.",
      tag: "Positioning",
    },
    {
      title: "Dual CTA pairing: self-serve entry + demo path on the same page",
      body: "MailerLite pairs \"Sign up free\" with \"Watch demo\". The capture shows \"Sign up free\" as the filled green button and \"Watch demo\" as a lighter outlined one. The note below changed from a 30-day trial in 2022 to a 14-day trial with no credit card required in 2026. A secondary demo path suggests room for visitors who want to look before signing up, without competing with the main button.",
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
    title: "Not sure why your page isn't converting?",
    body: "I map your visitor intent against your current messaging and CTA structure, then tell you exactly where the drop-off happens and how to fix it.",
    button: "Book a CRO audit",
  },
  relatedPosts: [
    {
      label: "Landing pages",
      title: "Landing page optimization best practices 2026",
      description: "From proof structure to CTA friction — the patterns that move the needle on SaaS landing pages.",
      href: "/blog/landing-page-optimization-best-practices-2026",
    },
    {
      label: "CRO",
      title: "AI conversion rate optimization for SaaS",
      description: "Using AI to diagnose conversion drop-off without drowning in session recordings.",
      href: "/blog/ai-conversion-rate-optimization-saas",
    },
    {
      label: "SaaS CRO",
      title: "SaaS traffic but no signups? Here's why",
      description: "Traffic without conversions is a messaging problem, not a traffic problem.",
      href: "/blog/saas-traffic-but-no-signups",
    },
  ],
  heroTitle: "MailerLite Swapped a Template Demo for One Rotating Word. Here's What the Homepage Shows",
  businessContext: "## The business context behind MailerLite's redesign\n\nIn July 2015 the top of the MailerLite homepage had no headline. It showed a sample newsletter called \"Coffee Stories\" and a green \"Get forever free account now\" button. The header listed Features, Pricing, Support, About us, Gallery and Blog. Under the hero sat \"86,748 happy customers worldwide and growing.\"\n\nBy June 2019 the hero read \"Advanced Email Marketing Made Simple\" with one \"Sign up free\" button. By July 2022 it read \"Create landing pages your audience will love\" with a free 30-day trial of premium features. In January 2026 the same frame shows \"email marketing\", a \"Watch demo\" button sits next to \"Sign up free\", and the trial note says 14 days with no credit card required. The menu lists use cases such as \"Solopreneurs\", \"Creators\" and \"Agencies\", and the page cites \"1M+ creators and businesses.\"\n\nThe 2026 page also has a \"Why Lite\" menu item, the line \"Making the complex simple is what we do best,\" and a \"Keeping it Lite\" section. The features menu spans websites, digital products, appointment booking and paid newsletter subscriptions, so this reads as an effort to keep the name credible. For SaaS teams whose product keeps growing, the lesson is to state the simplicity promise on the page itself.",
  quickAnswer: "MailerLite's biggest homepage change between 2015 and 2026 was the hero. In 2015 it showed a sample newsletter and one big button, \"Get forever free account now.\" In 2026 the headline reads \"Create email marketing your audience will love,\" and the middle words rotate through automations, landing pages, signup forms and websites. \"Sign up free\" is the most visible button, with \"Watch demo\" beside it. A section called \"Keeping it Lite\" restates the simplicity promise. If your brand signals simplicity but your product list grows, a named section like this reads as a direct answer to the complexity question.",
  marketingSummaryCards: [
    {
      label: "Positioning shift",
      value: "Template demo → Rotating headline",
      note: "2015 hero showed a sample newsletter; 2026 headline rotates one phrase",
    },
    {
      label: "ICP signal",
      value: "\"Solopreneurs\" in nav",
      note: "Audience segment named directly in navigation",
    },
    {
      label: "Sales motion",
      value: "Free signup + demo",
      note: "\"Sign up free\" is the filled main button, \"Watch demo\" sits beside it",
    },
    {
      label: "Brand protection",
      value: "\"Keeping it Lite\" section",
      note: "Links to \"This is how we keep it Lite\"",
    },
  ],
  articleBody: "---\ntitle: \"MailerLite Homepage Teardown: Jul 2015 to Jan 2026\"\nslug: mailerlite\ngeneratedAt: 2026-06-27T07:44:55.726Z\nsectionsIncluded: [\"01-intro\", \"02-quick-answer\", \"03-visual-timeline\", \"04-messaging-evolution\", \"05-cta-navigation-evolution\", \"07-business-context\", \"06-lessons-for-saas-teams\"]\n---\n# How MailerLite rewrote its homepage over 11 years\n\n*Jul 2015 → Jan 2026 · 4 snapshots · 7 min read*\n\n---\n\n# MailerLite Homepage Teardown: How a Simple Email Tool Became a Creator Marketing Platform\n\nOver 11 years, MailerLite turned its homepage from a single-product email pitch into a five-product platform headline — **\"Create email marketing automations landing pages signup forms websites your audience will love\"** — while keeping \"Lite\" in the brand and adding a section called **\"Keeping it Lite\"** to pre-empt the obvious objection. This teardown walks through what changed in the navigation, CTAs, and headings between 2015 and 2026, and what the pattern means if you're running a simple tool that's quietly becoming a suite.\n\n## Quick answer\n\nMailerLite's biggest homepage change between 2015 and 2026 was rewriting its H1 from a single-product email pitch into a five-category platform headline: **\"Create email marketing automations landing pages signup forms websites your audience will love.\"** The page now speaks to solopreneurs and independent creators who already know they need a full marketing suite — not first-time email tool buyers. If your brand name signals simplicity but your H1 lists five products, you need a named section on the page that pre-empts the complexity objection — or you will lose the buyers who chose you for being simple.\n\n## MailerLite's homepage arc 2015–2026: from email-only to five-product platform\n\n### 2015: a page built for one job\n\nThe July 2015 snapshot shows MailerLite at its simplest. The Wayback archive captured the visual but not the HTML text for early snapshots — what the screenshots show is a page organized around a single product: email marketing. There is no navigation pointing to websites, landing pages, or solopreneur segments. No section headings. No \"Watch demo\" path. The page assumes the visitor has one question: \"can I use this to send emails to my list?\" and tries to answer it directly.\n\n### 2019: expansion visible, story not yet committed\n\nThe January 2019 snapshot sits in the middle of MailerLite's expansion decade. Landing pages were added to the product around 2017; the page starts reflecting that. The visual change from 2015 is moderate — not a full rebrand, but the architecture is evolving. The changes across this period appear incremental: each new product gets a nav item, not a new homepage story. The page has not yet committed to a platform narrative.\n\n### January 2026: a platform page with an anti-complexity promise\n\nBy January 2026, the gap from the starting point is significant. The H1 lists five product categories: email, automations, landing pages, signup forms, and websites. A section heading reads **\"Keeping it Lite\"** — an explicit acknowledgment that listing five products raises the question \"is this still simple?\" and an attempt to answer it in the page structure. Visit your homepage and count how many products you mention above the fold. If the number is greater than one, check whether you also have an explicit section that addresses the complexity objection directly.\n\n## How MailerLite's H1 went from one product to five — and what they added to manage it\n\n### The headline shift: email-only to platform-wide\n\nThe Wayback archive did not preserve MailerLite's earliest HTML headlines — the visual screenshots exist but page text was not captured for early snapshots. What we can observe is where the headline landed by January 2026: **\"Create email marketing automations landing pages signup forms websites your audience will love.\"** This sentence lists five distinct product categories in a single sweep. The phrase \"your audience will love\" is an outcome-first frame — it speaks to someone building a relationship with subscribers, not just sending newsletters. This suggests the target buyer has shifted from a business owner sending company emails to a creator or solopreneur building a direct audience.\n\n### The section headings: four additions that manage the complexity signal\n\nThe January 2026 page added four section headings that did not appear in early snapshots: **\"You're in good company,\" \"Customer support is always here to help you,\" \"Templates that work,\"** and **\"Keeping it Lite.\"** The first three are trust signals — social proof, support availability, ready-made templates. All three answer the same underlying question: \"can I actually use this without a marketing team?\" The fourth — \"Keeping it Lite\" — is the most strategically significant. It names the complexity objection directly and pre-empts it in the page structure. When a page adds five products, some visitors will wonder whether the tool has outgrown them. MailerLite answers that question as a section heading.\n\n### What the messaging shift signals about the target buyer\n\nThe page now appears to be written for someone who already knows they need more than just email — but does not want the complexity of enterprise marketing software. This is consistent with the creator economy buyer: independent newsletter writers, digital product sellers, and solopreneurs who are aware of tools like Mailchimp and HubSpot but want something that won't require a week of setup. Visit your homepage and count how many objections your page pre-empts by name. If the answer is zero, you are assuming your visitors have more patience than most of them do.\n\n## How MailerLite's CTAs and navigation shifted the sales motion\n\n### CTA changes: from no observed entry to a dual-motion setup\n\nNo CTAs were preserved in the earliest Wayback captures. By January 2026, the page has two primary CTAs: **\"Sign up free\"** and **\"Watch demo.\"** These are not alternatives — they serve different buyer intents. \"Sign up free\" assumes the visitor is ready to try the product immediately, which is a product-led, self-serve assumption. \"Watch demo\" assumes the visitor wants to understand the platform before committing — consistent with a buyer evaluating the tool for a team or business decision, not a personal signup. The presence of both on the same page suggests MailerLite is serving two visitor types without forcing a choice at the top of the page: the individual creator who will sign up now, and the small business owner who needs to evaluate first.\n\n### Navigation changes: eight items added, including two audience segments\n\nBetween the earliest captured state and January 2026, eight navigation items were added: **\"Features,\" \"Pricing,\" \"Gallery,\" \"Templates,\" \"Newsletters,\" \"Websites,\" \"Solopreneurs,\"** and **\"Small business.\"** The last two are the most unusual. Most SaaS navigation names products or features — \"Newsletters\" and \"Websites\" fit that pattern. But \"Solopreneurs\" and \"Small business\" are audience segments, not product categories. Putting buyer types in the nav signals that MailerLite believes differentiation lives in who they serve, not just what they offer. A solopreneur building a paid newsletter and a small business owner sending promotional emails have different questions. Segment navigation lets each find their path without reading the whole page. Visit your navigation today and ask whether your nav items tell a visitor who the product is for — or only what it does.\n\n## The business context behind MailerLite's redesign\n\nMailerLite launched around 2010 as a deliberately simpler, cheaper alternative to Mailchimp. The name was the product promise: lighter tooling, faster setup, and a free tier that let small businesses and bloggers start without a credit card. The email marketing category in 2010–2015 rewarded exactly this positioning — most competitors had grown bloated chasing enterprise.\n\nBetween 2017 and 2022, MailerLite added landing pages, a website builder, automations, digital product sales, and paid newsletter subscriptions. The homepage reflects this: the H1 now lists five product categories, and the navigation adds \"Solopreneurs\" as an explicit audience segment. These moves are consistent with a deliberate pivot toward the creator economy — independent creators who need to build an audience and monetize it without switching between five different tools.\n\nThe broader industry shift is the bifurcation of email marketing into two tracks: enterprise automation (HubSpot, Klaviyo) and creator monetization (Kit, Beehiiv, Ghost). MailerLite's \"Keeping it Lite\" section heading suggests it chose the second track and knew the risk: adding five products while keeping \"Lite\" in the brand requires the product to actually stay simple to use. For SaaS teams in adjacent categories, the question is not whether to add features but which track to commit to — the homepage must reflect that choice clearly.\n\n## What SaaS teams can study from MailerLite's homepage evolution\n\n### Name your buyer in the nav, not just your product — MailerLite added \"Solopreneurs\" and \"Small business\" as segments\n\nMailerLite added **\"Solopreneurs\"** and **\"Small business\"** to its navigation alongside product categories like Newsletters and Websites. This is not a feature page — it is an audience segment that lets the visitor self-identify immediately. The page becomes relevant faster when the buyer sees their own description in the nav.\n\nThis pattern is worth testing when your product serves two or more distinct buyer types who arrive with different questions. A solopreneur building a paid newsletter and a team email marketer need to see different things on the same page. A segment nav item routes them without making them read all the copy.\n\nVisit your navigation today. If every item is a product or feature name, try adding one buyer-type item (\"For freelancers,\" \"For teams,\" \"For agencies\") and measure whether time-on-page or scroll depth increases for that segment.\n\n### Pre-empt the complexity objection with a named section — MailerLite added \"Keeping it Lite\" as platform expanded\n\nAs MailerLite's H1 expanded to list five products, the page added a section heading: **\"Keeping it Lite.\"** This is an on-page objection response. It names the tension — \"you are adding features, does this get harder to use?\" — and answers it in the page structure, not in fine print.\n\nThis applies when your product is adding features that might worry your existing buyers. A user who chose you for simplicity will feel the homepage no longer speaks to them if it now lists five products with no acknowledgment that the product stayed approachable. A named section costs nothing to test.\n\nWrite one H2 that explicitly names your core promise in the context of your expansion: \"Still the fastest setup in [category]\" or \"All the features, none of the learning curve.\" Test whether bounce rate changes for returning visitors.\n\n### Dual CTA for two buyer intents — \"Sign up free\" + \"Watch demo\" on the same page\n\nMailerLite's primary CTA section offers **\"Sign up free\"** (self-serve, immediate) and **\"Watch demo\"** (assisted, evaluative) side by side. This is not a fallback — it is a deliberate two-path design. The individual creator signs up now. The team buyer watches a demo first.\n\nThis pattern is relevant when your product has crossed from pure self-serve into team or business purchases. A single \"Start free trial\" CTA optimizes for the individual. Adding a demo path captures buyers who need to evaluate before committing, without removing the direct signup for those who are ready.\n\nRun a simple test: add a secondary \"Watch demo\" CTA below your primary one. Track whether the demo-path segment has a higher average contract value or shorter time-to-paid than the free trial segment. That data will tell you whether to invest in the demo path or drop it.",
  publishedAt: "2026-06-27T07:45:02.797Z",
  dateModified: "2026-12-23",
};
