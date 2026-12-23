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
  description: "Vercel replaced 'Develop. Preview. Ship.' with 'Build and deploy on the AI Cloud.' See what changed on its homepage between 2021 and 2026.",
  excerpt: "Between July 2021 and June 2026, Vercel changed its homepage headline three times. It moved from \"Develop. Preview. Ship.\", a workflow promise aimed at developers, to \"Build and deploy on the AI Cloud.\", a claim that names a technology category. The flat header links became Products, Resources and Solutions menus. This article walks through what changed, what those changes suggest about Vercel's pitch, and how to apply the same lens to your own homepage.",
  author: "Wael Aouididi",
  authorBio: "SaaS Growth Marketer and fractional growth lead. I help B2B SaaS founders diagnose landing page, CRO, positioning, and analytics leaks before scaling traffic.",
  datePublished: "2026-06-09",
  readTime: "8 min read",
  featuredImage: "/cro-teardowns/vercel/selected/2021-07.webp",
  featuredImageAlt: "Vercel homepage Jul 2021 — 'Develop. Preview. Ship.' workflow-promise hero aimed at frontend developers",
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
      note: "Workflow verbs became AI Cloud",
    },
    {
      label: "Section headings",
      value: "Rebuilt",
      note: "2021 subhead and \"Clone Template\" are gone",
    },
    {
      label: "Navigation",
      value: "Menus regrouped",
      note: "Flat links became dropdown menus",
    },
  ],
  messagingChanges: [
    {
      element: "Primary headline (H1)",
      before: "Develop. Preview. Ship.",
      after: "Build and deploy on the AI Cloud.",
      note: "This change can be read as a deliberate update to the primary value proposition frame. No confirmed strategy is implied.",
    },
    {
      element: "Meta description",
      before: "Deploy web projects with the best frontend developer experience and highest end-user performance.",
      after: "Vercel gives developers the frameworks, workflows, and infrastructure to build a faster, more personalized web.",
      note: "Meta description updated. The change in framing may reflect a positioning adjustment or an SEO update.",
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
    "Clone Template",
  ],
  ctaAdded: [
    "Talk to an Expert",
    "Explore Enterprise",
    "Ask AI",
  ],
  ctaRemoved: [
    "Import",
    "Import Third-Party Git Repository →",
    "Browse All Templates →",
  ],
  analysisBlocks: [
    {
      id: "analysis-2021-07",
      label: "Jul 2021 — original state",
      period: "Jul 2021",
      screenshotPath: "/cro-teardowns/vercel/selected/2021-07.webp",
      heading: "The original: product-led messaging",
      annotations: [
        "H1 reads: \"Develop. Preview. Ship.\", a direct workflow statement.",
        "Visible section headings include: \"Vercel combines the best developer experience with an obsessive focus on end-user performance. Our platform enables frontend teams to do their best work.\", \"Clone Template\".",
        "Navigation includes: \"Templates\", \"Integrations\", \"Analytics\", \"Customers\" — product category framing.",
        "Section headings later removed include: \"Vercel combines the best developer experience with an obsessive focus on end-user performance. Our platform enables frontend teams to do their best work.\".",
      ],
    },
    {
      id: "analysis-2023-01",
      label: "Jan 2023 — mid-transition",
      period: "Jan 2023",
      screenshotPath: "/cro-teardowns/vercel/selected/2023-01.webp",
      heading: "Mid-period: signs of a structural shift",
      annotations: [
        "The headline \"Develop. Preview. Ship.\" stays, now on one line. A customer logo row sits right under the buttons.",
        "New section headings appearing: \"Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.\", \"Product\".",
        "Changes across this period appear incremental rather than a single redesign event.",
      ],
    },
    {
      id: "analysis-current",
      label: "Jun 2026 — current state",
      period: "Jun 2026",
      screenshotPath: "/cro-teardowns/vercel/selected/current-live.webp",
      heading: "Today: updated positioning",
      annotations: [
        "H1 now reads: \"Build and deploy on the AI Cloud.\" — updated value proposition.",
        "Sales paths remain: \"Get a Demo\" in the hero, \"Talk to an Expert\" and \"Explore Enterprise\" lower down. \"Log In\" stays in the header, next to a new \"Ask AI\" button.",
      ],
    },
  ],
  lessonCards: [
    {
      title: "Vercel replaced \"Develop. Preview. Ship.\" with \"Build and deploy on the AI Cloud.\"",
      body: "The original headline described a workflow. The new headline names a category: \"the AI Cloud\". This suggests Vercel wants to be seen as infrastructure for the AI era, beyond a deployment tool. It reads as a move from workflow messaging to a category claim that ties the brand to AI.",
      tag: "Positioning",
    },
    {
      title: "Vercel kept its sales path and added \"Ask AI\" to the header",
      body: "The 2021 header had \"Contact\", \"Login\" and \"Sign Up\". Today's header shows \"Ask AI\", \"Log In\" and \"Sign Up\". The hero still pairs \"Start Deploying\", the dark primary button, with \"Get a Demo\". Lower down, \"Talk to an Expert\" and \"Explore Enterprise\" offer sales help. Self-serve and sales paths both stayed. The new header button lets visitors question the product directly.",
      tag: "Navigation",
    },
    {
      title: "The Products menu now opens with branded AI tools, not generic categories",
      body: "The Products menu opens with an \"AI Cloud\" group: \"AI Gateway\", \"Sandbox\", \"Vercel Agent\", \"AI SDK\" and \"v0\". A \"Core Platform\" group follows with \"CI/CD\", \"Content Delivery\" and \"Fluid Compute\". In 2021 the header showed flat links like \"Templates\" and \"Integrations\". Leading with AI product names suggests Vercel wants visitors to see AI first. It also adds navigation depth.",
      tag: "Strategy",
    },
    {
      title: "Vercel removed the subhead about \"obsessive focus on end-user performance\"",
      body: "The 2021 subheading promised \"the best developer experience with an obsessive focus on end-user performance\". That line is gone. Speed now appears as one word in the subhead: \"a faster, more personalized web\". The headline leads with AI instead. This suggests the messaging now puts AI capability ahead of speed.",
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
  businessContext: "## The business context behind Vercel's redesign\n\nVercel entered the five-year window as a frontend deployment platform. Its 2021 page title ended with \"For the best frontend teams\". Its positioning centered on the developer workflow loop captured by \"Develop. Preview. Ship.\", shorthand for a deploy-and-preview value proposition aimed at frontend engineering teams.\n\nThe shift to \"Build and deploy on the AI Cloud\" and the updated meta description, \"frameworks, workflows, and infrastructure to build a faster, more personalized web\", suggests the frame expanded beyond deployment speed. Dropping the \"best frontend teams\" qualifier from the page title reads as a reach toward a broader audience.\n\nThe route was gradual. In 2024 the headline called Vercel \"the Frontend Cloud\". In 2025 it read \"Your complete platform for the web.\" Only the current page names AI. The subhead under the 2025 and current headlines is the same sentence, so the AI label sits on top of an existing pitch. For SaaS teams, this suggests a category label can change while the supporting copy stays. Testing a repositioning of this size on a dedicated [SaaS landing page](/landing-page-for-saas) before rewriting the homepage keeps the downside contained if the new frame does not land.",
  quickAnswer: "Vercel replaced \"Develop. Preview. Ship.\" with \"Build and deploy on the AI Cloud.\" and reframed its meta description from \"best frontend developer experience\" to \"frameworks, workflows, and infrastructure.\" The flat header links became Products, Resources and Solutions menus. The pattern reads as a shift from workflow language to product and infrastructure framing. Across 5 snapshots, the hero buttons stayed the same: \"Start Deploying\" as the dark primary button, with \"Get a Demo\" beside it.",
  articleBody: "---\ntitle: \"Vercel Homepage Teardown: Jul 2021 to Jun 2026\"\nslug: vercel\ngeneratedAt: 2026-06-09T19:10:16.425Z\nsectionsIncluded: [\"01-intro\", \"02-quick-answer\", \"03-visual-timeline\", \"04-messaging-evolution\", \"05-cta-navigation-evolution\", \"06-lessons-for-saas-teams\"]\n---\n# How Vercel rewrote its homepage over 5 years\n\n*Jul 2021 → Jun 2026 · 5 snapshots · 8 min read*\n\n---\n\n# How Vercel Rewrote Its Homepage Over 5 Years\n\nBetween July 2021 and June 2026, Vercel replaced its homepage three times. The headline shifted from **\"Develop. Preview. Ship.\"** — a workflow promise aimed at developers — to **\"Build and deploy on the AI Cloud\"**, a platform claim that names a technology category. The navigation was rebuilt entirely, with 8 items added and 8 removed. This article walks through what changed, what those changes signal about who Vercel is now selling to, and how to apply the same lens to your own homepage.\n\n## Quick answer: Vercel homepage messaging changes\n\nVercel replaced **\"Develop.Preview.Ship.\"** with **\"Build and deploy on the AI Cloud.\"**, reframed its meta description from \"best frontend developer experience\" to \"frameworks, workflows, and infrastructure,\" and overhauled its navigation with 8 items added and 8 removed. The pattern shows a shift from workflow-focused language to product-and-infrastructure framing. The evidence spans 5 snapshots and includes major content architecture changes — 12 section headings added, 2 removed — signaling a structural rewrite of how the page presents its pitch.\n\n## Vercel homepage positioning: how the headline changed from 2021 to 2026\n\n### What changed\n\nThe headline dropped all product explanation. The 2021 version read **\"Develop.Preview.Ship.\"** — three verbs a developer could understand without prior context. The current version reads **\"Build and deploy on the AI Cloud.\"** The phrase **\"the AI Cloud\"** now carries the entire category definition, with no supporting explanation visible above the fold.\n\n### Why it matters\n\nThe page no longer tells a first-time visitor what Vercel is. This shift is consistent with the navigation changes: earlier versions included **\"Templates\"**, **\"Integrations\"**, and **\"Analytics\"** — labels that signal product categories. The current navigation and meta description (now: \"frameworks, workflows, and infrastructure\") suggest the company expects visitors to arrive already knowing they need a deployment platform.\n\n### What it costs\n\nCount how many words in your headline require prior knowledge of your company or category. Vercel's went from zero to five. This creates a clarity gap if the visitor does not recognize the category term and has no prior brand exposure — common when most traffic arrives from non-branded search or cold paid channels.\n\n## Vercel's messaging shift: who the homepage speaks to now\n\n### Who the old page served\n\n**\"Develop. Preview. Ship.\"** — three verbs describing a deployment workflow. The original headline named the stages a developer moves through when shipping frontend code. The meta description promised **\"the best frontend developer experience\"** — vocabulary for someone already comparing deployment tools.\n\n### Who the new page serves\n\n**\"Build and deploy on the AI Cloud\"** names two capabilities and a category. The new meta description lists **\"frameworks, workflows, and infrastructure\"** — three capability types instead of one workflow outcome. The page now speaks to visitors evaluating platform capabilities, not just deployment speed.\n\n### What this means for the sales process\n\nVercel's new meta lists three categories instead of naming a single outcome. If your headline does the same, check what your visitor knows before they land. A multi-capability headline works when buyers arrive already comparing platforms. Does your page assume the visitor knows what category you compete in?\n\n## Vercel's homepage CTA shift: from conversion path to product catalog\n\n### What changed\n\nVercel replaced its conversion-focused CTAs with ten product-feature links.\n\nThe old homepage included **\"Contact\"**, **\"Contact Us\"**, and **\"Login\"** — standard paths for buyers ready to evaluate or access the product. Those are gone. The new CTAs point to features: **\"AI Cloud\"**, **\"Vercel Agent\"**, **\"CI/CD\"**, **\"Fluid Compute\"**.\n\n### What Vercel's CTA shift requires from visitors\n\nThe page no longer guides visitors toward a single action.\n\nSomeone landing on the homepage now chooses from ten feature-specific CTAs without a clear \"start here\" option. This structure may work when visitors arrive already knowing which part of the platform they need — but filters out anyone who needs the page to suggest the next step.\n\n### Audit your own page\n\nOpen your homepage in a private window. Can a first-time visitor identify the primary action in under three seconds?\n\nIf you have more than two CTAs competing for attention above the fold, remove all but one and test conversion rate over 14 days. Vercel's multi-CTA layout assumes brand recognition that most companies do not yet have.\n\n## Should SaaS companies copy Vercel's homepage strategy? When it works and when it doesn't\n\n### The pattern\n\nVercel's homepage evolution shows how incremental changes in the same direction compound into a brand-level shift. Over five years and five snapshots, 12 section headings were added, 2 removed. The navigation was completely overhauled — 8 new items, 8 removed. The headline changed from **\"Develop. Preview. Ship.\"** to **\"Build and deploy on the AI Cloud.\"** No single update was dramatic, yet the final page speaks to a completely different buyer than the first.\n\n### Who should copy this\n\nYou can copy this if strangers already know what your product does before they land on your homepage. Test: search your company name plus \"alternative\" in Google. If the results assume category knowledge, your brand carries that context. Vercel's nav now includes **\"AI Cloud\"** and **\"v0\"** — labels that only make sense if you already know what Vercel is.\n\n### Who should NOT copy this\n\nIf most homepage visitors arrive via non-branded search or paid ads, they land without knowing your category. A page built for buyers who already understand what you do will feel vague to them. Example: Vercel removed the explanation **\"Vercel combines the best developer experience with an obsessive focus on end-user performance.\"** That worked because their brand now does that work before the page loads.\n\n### The test before you copy\n\nCount how many of your nav labels assume the visitor already knows your product category — like Vercel's **\"AI Cloud\"**, **\"AI SDK\"**, or **\"v0\"**. If that number is above 2 and most of your traffic comes from searches like \"deployment platform\" rather than your company name, add one clarity-first label that completes the sentence: \"This is a _____ for _____.\"",
  internalLinkSuggestions: [
    "/cro-teardowns/linear",
    "/cro-teardowns/lemlist",
    "/cro-teardowns/intercom",
  ],
  publishedAt: "2026-06-01T15:43:00.000Z",
  dateModified: "2026-12-23",
};
