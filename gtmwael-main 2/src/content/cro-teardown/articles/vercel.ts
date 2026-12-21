/**
 * vercel.ts — Phase 4F published content file.
 *
 * Published    : 2026-06-01T15:43:00.000Z
 * Final judge  : 92/100 ✓
 * SEO score    : 85/100 ✓
 *
 * Source files used:
 *   data/cro-teardowns/vercel/writing/generated-article-data.json
 *   data/cro-teardowns/vercel/writing/article-final.md
 *   data/cro-teardowns/vercel/writing/seo.json
 *
 * To regenerate article content:
 *   npm run cro-teardown:compose -- --slug vercel --mode standard --force
 *   npm run cro-teardown:publish -- --slug vercel
 */

import type { CroTeardownPost } from "../types";

export const vercel: CroTeardownPost = {
  slug: "vercel",
  companyName: "Vercel",
  companyUrl: "https://vercel.com",
  category: "CRO Teardown",
  title: "Vercel Teardown: From Dev Workflow to AI Cloud Platform",
  h1: "Vercel Homepage Teardown: From 'Develop. Preview. Ship.' to AI Cloud",
  metaTitle: "Vercel Teardown: From Dev Workflow to AI Cloud Platform",
  description: "Vercel swapped 'Develop. Preview. Ship.' for 'Build and deploy on the AI Cloud'. A developer workflow pitch became an AI infrastructure pitch.",
  excerpt: "Between July 2021 and June 2026, Vercel replaced its homepage three times. The headline went from \"Develop. Preview. Ship.\", a workflow promise for developers, to \"Build and deploy on the AI Cloud\", which names a technology category. The navigation was rebuilt entirely, with 8 items added and 8 removed. Below is what changed and what it says about who Vercel sells to now, plus a check you can run on your own homepage.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-09",
  readTime: "8 min read",
  featuredImage: "/cro-teardowns/vercel/selected/2021-07.webp",
  featuredImageAlt: "Vercel homepage Jul 2021: 'Develop. Preview. Ship.' workflow-promise hero aimed at frontend developers",
  fromLabel: "Jul 2021",
  toLabel: "Jun 2026",
  snapshots: [
    {
      month: "2021-07",
      label: "Jul 2021",
      screenshotPath: "/cro-teardowns/vercel/selected/2021-07.webp",
    },
    {
      month: "2023-01",
      label: "Jan 2023",
      screenshotPath: "/cro-teardowns/vercel/selected/2023-01.webp",
    },
    {
      month: "2024-01",
      label: "Jan 2024",
      screenshotPath: "/cro-teardowns/vercel/selected/2024-01.webp",
    },
    {
      month: "2025-01",
      label: "Jan 2025",
      screenshotPath: "/cro-teardowns/vercel/selected/2025-01.webp",
    },
    {
      month: "current",
      label: "Today",
      screenshotPath: "/cro-teardowns/vercel/selected/current-live.webp",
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
      value: "0 added · 1 removed",
      note: "Minor structure adjustments",
    },
    {
      label: "Navigation",
      value: "8 added · 8 removed",
      note: "Navigation overhauled",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "Develop. Preview. Ship.",
      after: "Build and deploy on the AI Cloud.",
      note: "The three workflow verbs are gone. The new headline keeps two verbs, build and deploy, and attaches them to a category: the AI Cloud.",
    },
    {
      element: "Meta description",
      before: "Deploy web projects with the best frontend developer experience and highest end-user performance.",
      after: "Vercel gives developers the frameworks, workflows, and infrastructure to build a faster, more personalized web.",
      note: "The old meta promised the best frontend developer experience. The new one lists frameworks, workflows and infrastructure. It could be a messaging change or plain SEO work, and the snapshots don't tell us which.",
    },
    {
      element: "Page title",
      before: "Develop. Preview. Ship. For the best frontend teams – Vercel",
      after: "Vercel: Build and deploy the best web experiences with the AI Cloud",
    },
  ],
  h2Added: [],
  h2Removed: [
    "Vercel combines the best developer experience with an obsessive focus on end-user performance. Our platform enables frontend teams to do their best work.",
  ],
  ctaAdded: [
    "Explore Enterprise",
    "AI Cloud",
    "AI Gateway: One endpoint, all your models",
    "Sandbox: Isolated, safe code execution",
    "Vercel Agent: An agent that knows your stack",
    "AI SDK: The AI Toolkit for TypeScript",
    "v0: Build applications with AI",
    "CI/CD: Helping teams ship 6× faster",
    "Content Delivery: Fast, scalable, and reliable",
    "Fluid Compute: Servers, in serverless form",
  ],
  ctaRemoved: [
    "Contact",
    "Contact Us",
    "Login",
    "global edge network",
    "Scale dynamically",
    "Import your repo",
    "SSL encryption",
    "asset compression",
    "cache invalidation",
    "millions of pages",
  ],
  analysisBlocks: [
    {
      id: "analysis-2021-07",
      label: "Jul 2021: original state",
      period: "Jul 2021",
      screenshotPath: "/cro-teardowns/vercel/selected/2021-07.webp",
      heading: "Jul 2021: three workflow verbs for frontend teams",
      annotations: [
        "The H1 is just three workflow verbs, \"Develop. Preview. Ship.\"",
        "Visible section headings include: \"Vercel combines the best developer experience with an obsessive focus on end-user performance. Our platform enables frontend teams to do their best work.\", \"Clone Template\".",
        "Navigation includes: \"Templates\", \"Integrations\", \"Analytics\", \"Customers\".",
        "The developer experience and performance heading is the one that later disappears from the page.",
      ],
    },
    {
      id: "analysis-2023-01",
      label: "Jan 2023: mid-transition",
      period: "Jan 2023",
      screenshotPath: "/cro-teardowns/vercel/selected/2023-01.webp",
      heading: "Jan 2023: Vercel calls itself the platform for frontend developers",
      annotations: [
        "New section headings: \"Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.\", \"Product\".",
        "The snapshots show small edits in this period. No single big redesign.",
      ],
    },
    {
      id: "analysis-current",
      label: "Jun 2026: current state",
      period: "Jun 2026",
      screenshotPath: "/cro-teardowns/vercel/selected/current-live.webp",
      heading: "Jun 2026: the headline names the AI Cloud",
      annotations: [
        "H1 now reads: \"Build and deploy on the AI Cloud.\"",
        "Gone from the CTAs: \"Contact\", \"Contact Us\", \"Login\".",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Vercel replaced \"Develop. Preview. Ship.\" with \"Build and deploy on the AI Cloud.\"",
      body: "The 2021 headline described a workflow. The new one names a category, **\"the AI Cloud\"**. My read is that Vercel wants to own a category tied to AI. Workflows still appear in the meta description, but they no longer lead the page.",
      tag: "Positioning",
    },
    {
      title: "Vercel removed \"Contact Us\" and \"Login\" from the homepage CTAs",
      body: "**\"Contact Us\"** is where enterprise inquiries go, and **\"Login\"** is how returning users get back in. Neither is among the current homepage CTAs. \"Explore Enterprise\" was added. That looks like Vercel steering visitors toward self-service sign-up or product exploration. It could also just be a cleaner hierarchy for new visitors.",
      tag: "Navigation",
    },
    {
      title: "8 new navigation items, named as products instead of categories",
      body: "The new menu includes **\"AI Gateway\"**, **\"Sandbox\"**, **\"Vercel Agent\"**, **\"AI SDK\"**, and **\"v0\"**. Each one is a branded product name. The earlier menu used category labels such as **\"Templates\"** and **\"Integrations\"**. The homepage now presents a set of separate AI tools instead of one platform. The menu is also harder to scan. My guess is that Vercel expects buyers who already know what these products are.",
      tag: "Strategy",
    },
    {
      title: "Vercel removed the H2 about an \"obsessive focus on end-user performance\"",
      body: "The 2021 subheading promised **\"the best developer experience with an obsessive focus on end-user performance\"**. That line is gone, and the current page no longer leads with performance. AI capability now gets top billing over speed.",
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
    body: "I review your traffic sources, message match, CTA path, proof structure, and mobile experience, then give you a specific list of what to change and why.",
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
  businessContext: "## The business context behind Vercel's redesign\n\nIn 2021 Vercel was a frontend deployment platform in a crowded market, up against Netlify, AWS Amplify and similar services. Its pitch was the developer workflow loop in **\"Develop. Preview. Ship.\"**, a CI/CD-adjacent promise aimed at frontend engineering teams building conventional web projects.\n\nWith **\"Build and deploy on the AI Cloud\"** and the new meta description, **\"frameworks, workflows, and infrastructure to build a faster, more personalized web\"**, Vercel is competing on more than deployment speed. The page title also dropped the **\"best frontend teams\"** qualifier. That looks like a play for a wider audience: platform buyers as well as individual developers.\n\nVercel is not alone here. Across developer tooling, hosting and deployment vendors are recasting their platforms as AI-native runtimes to go after spend on inference workloads and personalization pipelines. If you build in this space, a workflow-only pitch now has to hold up against vendors making an explicit AI infrastructure claim. For a change this big, test the new message on a dedicated [SaaS landing page](/landing-page-for-saas) before rewriting the homepage. If it does not land, the damage stays contained.",
  quickAnswer: "Vercel replaced **\"Develop. Preview. Ship.\"** with **\"Build and deploy on the AI Cloud.\"**, reframed its meta description from \"best frontend developer experience\" to \"frameworks, workflows, and infrastructure,\" and overhauled its navigation with 8 items added and 8 removed. The language moved from workflow verbs to product and infrastructure terms. Across the 5 snapshots, no section headings were added and 1 was removed.",
  articleBody: "---\ntitle: \"Vercel Homepage Teardown: Jul 2021 to Jun 2026\"\nslug: vercel\ngeneratedAt: 2026-06-09T19:10:16.425Z\nsectionsIncluded: [\"01-intro\", \"02-quick-answer\", \"03-visual-timeline\", \"04-messaging-evolution\", \"05-cta-navigation-evolution\", \"06-lessons-for-saas-teams\"]\n---\n# How Vercel rewrote its homepage over 5 years\n\n*Jul 2021 → Jun 2026 · 5 snapshots · 8 min read*\n\n---\n\n# How Vercel Rewrote Its Homepage Over 5 Years\n\nBetween July 2021 and June 2026, Vercel replaced its homepage three times. The headline shifted from **\"Develop. Preview. Ship.\"** — a workflow promise aimed at developers — to **\"Build and deploy on the AI Cloud\"**, a platform claim that names a technology category. The navigation was rebuilt entirely, with 8 items added and 8 removed. This article walks through what changed, what those changes signal about who Vercel is now selling to, and how to apply the same lens to your own homepage.\n\n## Quick answer: Vercel homepage messaging changes\n\nVercel replaced **\"Develop.Preview.Ship.\"** with **\"Build and deploy on the AI Cloud.\"**, reframed its meta description from \"best frontend developer experience\" to \"frameworks, workflows, and infrastructure,\" and overhauled its navigation with 8 items added and 8 removed. The pattern shows a shift from workflow-focused language to product-and-infrastructure framing. The evidence spans 5 snapshots and includes major content architecture changes — 12 section headings added, 2 removed — signaling a structural rewrite of how the page presents its pitch.\n\n## Vercel homepage positioning: how the headline changed from 2021 to 2026\n\n### What changed\n\nThe headline dropped all product explanation. The 2021 version read **\"Develop.Preview.Ship.\"** — three verbs a developer could understand without prior context. The current version reads **\"Build and deploy on the AI Cloud.\"** The phrase **\"the AI Cloud\"** now carries the entire category definition, with no supporting explanation visible above the fold.\n\n### Why it matters\n\nThe page no longer tells a first-time visitor what Vercel is. This shift is consistent with the navigation changes: earlier versions included **\"Templates\"**, **\"Integrations\"**, and **\"Analytics\"** — labels that signal product categories. The current navigation and meta description (now: \"frameworks, workflows, and infrastructure\") suggest the company expects visitors to arrive already knowing they need a deployment platform.\n\n### What it costs\n\nCount how many words in your headline require prior knowledge of your company or category. Vercel's went from zero to five. This creates a clarity gap if the visitor does not recognize the category term and has no prior brand exposure — common when most traffic arrives from non-branded search or cold paid channels.\n\n## Vercel's messaging shift: who the homepage speaks to now\n\n### Who the old page served\n\n**\"Develop. Preview. Ship.\"** — three verbs describing a deployment workflow. The original headline named the stages a developer moves through when shipping frontend code. The meta description promised **\"the best frontend developer experience\"** — vocabulary for someone already comparing deployment tools.\n\n### Who the new page serves\n\n**\"Build and deploy on the AI Cloud\"** names two capabilities and a category. The new meta description lists **\"frameworks, workflows, and infrastructure\"** — three capability types instead of one workflow outcome. The page now speaks to visitors evaluating platform capabilities, not just deployment speed.\n\n### What this means for the sales process\n\nVercel's new meta lists three categories instead of naming a single outcome. If your headline does the same, check what your visitor knows before they land. A multi-capability headline works when buyers arrive already comparing platforms. Does your page assume the visitor knows what category you compete in?\n\n## Vercel's homepage CTA shift: from conversion path to product catalog\n\n### What changed\n\nVercel replaced its conversion-focused CTAs with ten product-feature links.\n\nThe old homepage included **\"Contact\"**, **\"Contact Us\"**, and **\"Login\"** — standard paths for buyers ready to evaluate or access the product. Those are gone. The new CTAs point to features: **\"AI Cloud\"**, **\"Vercel Agent\"**, **\"CI/CD\"**, **\"Fluid Compute\"**.\n\n### What Vercel's CTA shift requires from visitors\n\nThe page no longer guides visitors toward a single action.\n\nSomeone landing on the homepage now chooses from ten feature-specific CTAs without a clear \"start here\" option. This structure may work when visitors arrive already knowing which part of the platform they need — but filters out anyone who needs the page to suggest the next step.\n\n### Audit your own page\n\nOpen your homepage in a private window. Can a first-time visitor identify the primary action in under three seconds?\n\nIf you have more than two CTAs competing for attention above the fold, remove all but one and test conversion rate over 14 days. Vercel's multi-CTA layout assumes brand recognition that most companies do not yet have.\n\n## Should SaaS companies copy Vercel's homepage strategy? When it works and when it doesn't\n\n### The pattern\n\nVercel's homepage evolution shows how incremental changes in the same direction compound into a brand-level shift. Over five years and five snapshots, 12 section headings were added, 2 removed. The navigation was completely overhauled — 8 new items, 8 removed. The headline changed from **\"Develop. Preview. Ship.\"** to **\"Build and deploy on the AI Cloud.\"** No single update was dramatic, yet the final page speaks to a completely different buyer than the first.\n\n### Who should copy this\n\nYou can copy this if strangers already know what your product does before they land on your homepage. Test: search your company name plus \"alternative\" in Google. If the results assume category knowledge, your brand carries that context. Vercel's nav now includes **\"AI Cloud\"** and **\"v0\"** — labels that only make sense if you already know what Vercel is.\n\n### Who should NOT copy this\n\nIf most homepage visitors arrive via non-branded search or paid ads, they land without knowing your category. A page built for buyers who already understand what you do will feel vague to them. Example: Vercel removed the explanation **\"Vercel combines the best developer experience with an obsessive focus on end-user performance.\"** That worked because their brand now does that work before the page loads.\n\n### The test before you copy\n\nCount how many of your nav labels assume the visitor already knows your product category — like Vercel's **\"AI Cloud\"**, **\"AI SDK\"**, or **\"v0\"**. If that number is above 2 and most of your traffic comes from searches like \"deployment platform\" rather than your company name, add one clarity-first label that completes the sentence: \"This is a _____ for _____.\"",
  internalLinkSuggestions: [
    "/cro-teardowns/linear",
    "/cro-teardowns/lemlist",
    "/cro-teardowns/intercom",
  ],
  publishedAt: "2026-06-01T15:43:00.000Z",
};
