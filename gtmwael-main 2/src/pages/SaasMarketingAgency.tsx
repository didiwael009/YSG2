import { ArrowRight, BarChart2, CheckCircle2, ExternalLink, LayoutTemplate, Mail, MessageSquare, Minus, Target, TrendingUp, XCircle, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import AnimateIn from "@/components/AnimateIn";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { AdsRow, LandingPagesGrid } from "@/components/WorkShowcase";
import { BOOKING_URL } from "@/lib/constants";

const GRIZZLE_URL = "https://grizzle.io/blog/best-saas-content-marketing-agencies";
const AIMERS_URL = "https://aimers.io/blog/top-15-saas-digital-marketing-agencies";
const CAMPFIRE_URL = "https://www.campfirelabs.co/blog/saas-content-marketing-agencies";
const GMP_URL = "https://www.growthmarketingpro.com/best-saas-marketing-agencies/";

const faqItems = [
  {
    question: "What does a SaaS marketing agency do?",
    answer:
      "A SaaS marketing agency usually sells channels: SEO, paid ads, content, email, CRO or demand generation, often as separate services on a monthly retainer. For an early-stage SaaS or digital product, the bigger need is often a connected system: positioning, landing pages, conversion path, analytics and acquisition working together.",
  },
  {
    question: "How much does a SaaS marketing agency cost?",
    answer: (
      <>
        Most SaaS content marketing agency retainers start at{" "}
        <a href={GRIZZLE_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          $5,000 to $10,000 a month, with $20,000 or more for full service
        </a>
        . A ranking of 15 SaaS digital marketing agencies lists{" "}
        <a href={AIMERS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          monthly prices from $3,500 to $20,000
        </a>
        . Agencies publish these figures about themselves or their competitors, so read them as price points, not market averages.
      </>
    ),
  },
  {
    question: "Are you a SaaS marketing agency?",
    answer:
      "Not in the traditional sense. I work more like a fractional growth lead for SaaS and digital founders. I find what is blocking growth, fix the core conversion assets, and connect execution across landing pages, CRO, ads, outreach, SEO content and analytics.",
  },
  {
    question: "When should a SaaS founder hire a marketing agency?",
    answer:
      "Hire one when you already have clear positioning, a proven offer, working conversion paths, reliable tracking and enough budget to scale execution. If one of the five readiness checks on this page fails, start with a GTM and conversion diagnosis instead.",
  },
  {
    question: "What is the best SaaS marketing agency for an early-stage startup?",
    answer: (
      <>
        The best one is the one whose minimums fit your stage. Some agencies on the top lists publish their target clients, such as{" "}
        <a href={AIMERS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          companies at $50,000+ MRR
        </a>{" "}
        or{" "}
        <a href={CAMPFIRE_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          Series B to C
        </a>
        . Before you reach that point, fix positioning, the landing page and tracking, then prove one channel at small volume.
      </>
    ),
  },
  {
    question: "What should I fix before spending more on SaaS marketing services?",
    answer:
      "Start with positioning, landing page clarity, CTA hierarchy, proof, analytics and conversion friction. If these are weak, more traffic usually creates more waste, not more pipeline.",
  },
  {
    question: "Do you offer SaaS marketing services?",
    answer:
      "Yes. I help with SaaS positioning, GTM strategy, landing pages, CRO, Meta Ads, cold email, LinkedIn outreach, analytics and SEO content as parts of one growth system.",
  },
  {
    question: "Do you help with SEO for SaaS?",
    answer:
      "Yes, but not as a standalone service. I use SEO to capture intent and support trust and pipeline, not just rankings.",
  },
  {
    question: "Do you help with paid ads?",
    answer:
      "Yes. I help with Meta Ads and paid acquisition strategy, especially where ads need better landing pages, stronger offers, clearer tracking and better conversion paths.",
  },
  {
    question: "Do you help with cold email?",
    answer:
      "Yes. I handle the full cold email process: targeting, domain setup, deliverability, personalisation, sequences, follow-up copy and testing.",
  },
];

const fitItems = [
  "You have traffic but weak demo bookings or signups.",
  "You are running ads, but the landing page is not converting.",
  "You send cold emails, but replies are low or inconsistent.",
  "You have a strong product, but the website does not explain it clearly.",
  "You run a digital product or SaaS that is too early for an agency retainer and too busy to keep guessing.",
  "You need someone who can think strategically and still execute.",
];

const engagementSteps = [
  {
    number: "01",
    title: "Diagnosis",
    body: "I review your website, funnel, messaging, acquisition channels and conversion path. The goal is to find what is blocking trust, demos, trials or qualified pipeline.",
  },
  {
    number: "02",
    title: "Bottleneck Map",
    body: "You get a short list of what to fix first. Some fixes make the offer clear fast. Some remove friction. Some make ads cheaper. We start with the fixes that move pipeline most.",
  },
  {
    number: "03",
    title: "Execution",
    body: "I rewrite, restructure, test and improve the core GTM assets: homepage, landing page, cold email sequence, ad angle, analytics setup or B2B SaaS marketing strategy.",
  },
  {
    number: "04",
    title: "Iteration",
    body: "Once the foundation holds, we review performance and decide what to scale. More traffic only makes sense when the page, offer and funnel are ready for it.",
  },
];

const fixItems = [
  {
    icon: MessageSquare,
    title: "Positioning",
    body: "If buyers cannot understand what you do in a few seconds, every channel gets harder. I clarify who the product is for, what problem it solves and why your solution is different.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing Page Clarity",
    body: "A SaaS landing page is not a design asset. I restructure the page so visitors understand the offer, the value, the proof and the CTA before they leave.",
    link: { label: "SaaS landing page strategy", path: "/landing-page-for-saas" },
  },
  {
    icon: TrendingUp,
    title: "CRO and Conversion Path",
    body: "SaaS CRO is not button-colour testing. I look for confusion, doubt, weak proof, CTA friction, mobile issues, form friction and broken steps between first visit and demo booking.",
    link: { label: "SaaS conversion rate optimisation", path: "/conversion-rate-optimisation-specialist" },
  },
  {
    icon: Target,
    title: "Paid Ads and Message Match",
    body: "Ads do not work in isolation. Before recommending more spend, I check whether the ad angle, audience intent, landing page, CTA, tracking and follow-up path are strong enough to convert.",
    link: { label: "Meta Ads for SaaS", path: "/meta-ads-for-saas" },
  },
  {
    icon: Mail,
    title: "Cold Email and Outreach",
    body: "Cold email is more than a sequence. I handle targeting, deliverability, personalisation, offer angle and reply handling. For Shipzzer, that meant a 50% open rate and a 7% reply rate within 90 days.",
    link: { label: "Cold email for SaaS", path: "/cold-email-for-saas" },
  },
  {
    icon: BarChart2,
    title: "Analytics and Growth Visibility",
    body: "Many SaaS teams do not have a growth problem. They have a visibility problem. I define the basic events, conversion points and funnel signals you need to make better decisions.",
  },
];

const agencyPricePoints = [
  {
    figure: "$5,000 to $10,000 / month",
    body: "Where most SaaS content marketing agency retainers start. Full service runs $20,000 a month or more.",
    source: "Grizzle",
    url: GRIZZLE_URL,
  },
  {
    figure: "$3,500 to $20,000 / month",
    body: "The range of monthly prices published across a ranking of 15 SaaS digital marketing agencies.",
    source: "Aimers",
    url: AIMERS_URL,
  },
  {
    figure: "$3,889 + $5,000 ad spend",
    body: "Kalungi's monthly retainer, plus a minimum of $5,000 a month in ad spend. Another agency on the same list recommends at least $3,000 of ad spend per platform.",
    source: "Aimers",
    url: AIMERS_URL,
  },
  {
    figure: "$8,000 / month minimum",
    body: "The minimum retainer of one agency on a list of the best SaaS marketing agencies.",
    source: "Growth Marketing Pro",
    url: GMP_URL,
  },
  {
    figure: "$50,000+ MRR",
    body: "The company size Hey Digital is best suited to, or earlier-stage companies spending at least $5,000 a month on ads.",
    source: "Aimers",
    url: AIMERS_URL,
  },
  {
    figure: "Series B to C",
    body: "The core clients of one agency on a SaaS content agency list, which adds: \"earlier-stage teams may find the engagement pricier than they need.\"",
    source: "Campfire Labs",
    url: CAMPFIRE_URL,
  },
];

const readinessChecks = [
  {
    number: "01",
    check: "A buyer can tell what you do, and for whom, in a few seconds.",
    ifNot: "Fix positioning first. Every channel an agency runs will inherit the confusion.",
    proof: "Zembra: 4× revenue in 8 months after a rebrand, a new website and reworked outbound",
    path: "/case-study/zembra",
  },
  {
    number: "02",
    check: "Your landing page converts the traffic you already have.",
    ifNot: "Fix the page before you buy more visits.",
    proof: "Pubrella: 3× visit-to-signup conversion",
    path: "/case-study/pubrella",
  },
  {
    number: "03",
    check: "Your tracking shows where visitors drop and which channel converts.",
    ifNot: "Set up clean tracking. Without it, an agency report cannot tell you what worked.",
    proof: "Pubrella: positioning first, then clean tracking, then CRO",
    path: "/case-study/pubrella",
  },
  {
    number: "04",
    check: "One channel already brings replies or leads at small volume.",
    ifNot: "Prove one channel yourself before paying someone to scale several.",
    proof: "Shipzzer: top 3 Google rankings, 50% open rate and 7% reply rate in 90 days",
    path: "/case-study/shipzzer",
  },
  {
    number: "05",
    check: "You know your cost per lead and can live with it.",
    ifNot: "Bring it down before you add ad spend minimums on top of a retainer.",
    proof: "GrowApp: bootstrapped SaaS launched on AppSumo, cost per lead down 73%",
    path: "/case-study/growapp",
  },
];

const proofItems = [
  {
    company: "Zembra",
    tag: "Rebrand + Outbound GTM",
    result: "4× revenue growth in 8 months",
    body: "The product had traction but unclear positioning and a cold email system that was not converting. I led the rebrand, rebuilt the website and reworked the outbound.",
    path: "/case-study/zembra",
  },
  {
    company: "Shipzzer",
    tag: "SEO + Cold Email",
    result: "Top 3 rankings · 50% open rate · 7% reply rate in 90 days",
    body: "A B2B SaaS platform in freight forwarding with weak search visibility and unclear ICP messaging. I restructured the positioning, built cold email sequences and laid the SEO foundations.",
    path: "/case-study/shipzzer",
  },
  {
    company: "Pubrella",
    tag: "Landing Page CRO",
    result: "3× visit-to-signup conversion",
    body: "Positioning and brand messaging came first. Then traffic with clean tracking. Then analytics-led CRO. The refreshed landing page tripled conversion.",
    path: "/case-study/pubrella",
  },
  {
    company: "GrowApp",
    tag: "Full GTM Launch",
    result: "Bootstrapped SaaS launched on AppSumo · cost per lead down 73%",
    body: "A product I built and launched from zero, including product marketing, the landing page, the AppSumo launch and the full acquisition system.",
    path: "/case-study/growapp",
  },
];

const methodSteps = [
  "Clarify the positioning.",
  "Fix the landing page.",
  "Remove conversion friction.",
  "Make tracking visible.",
  "Scale acquisition.",
];

const SaasMarketingAgency = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* ══════════════════════════════════════════════
          1. HERO (dark)
      ══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 bg-[radial-gradient(circle_at_15%_0%,rgba(124,60,255,0.28),transparent_35%),radial-gradient(circle_at_85%_5%,rgba(255,91,31,0.18),transparent_30%),linear-gradient(135deg,#090713_0%,#170920_46%,#070711_100%)]">
        <div className="container relative z-10 mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="flex-1 max-w-xl">
              <AnimateIn delay={100}>
                <p className="text-primary font-medium text-sm uppercase tracking-widest mb-4">
                  For SaaS and Digital Founders
                </p>
              </AnimateIn>
              <AnimateIn delay={150}>
                <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] mb-6">
                  SaaS Marketing Agency Alternative for Founders Not Ready for a Retainer
                </h1>
              </AnimateIn>
              <AnimateIn delay={200}>
                <p className="text-lg text-[#cec8dd] mb-8 leading-relaxed">
                  I work with SaaS and digital founders before they are ready to pay an agency every month. Most do not need a bigger marketing team first. They need a sharper message, a clearer landing page, a stronger offer and a conversion path that keeps trust intact until the demo call.
                </p>
              </AnimateIn>
              <AnimateIn delay={250}>
                <ul className="space-y-3 mb-8">
                  {[
                    "Fix positioning before you pay for traffic",
                    "Run landing pages, ads, email and CRO as one system",
                    "Turn attention into qualified pipeline",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-white/90">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimateIn>
              <AnimateIn delay={300}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="hero" size="xl" className="group" asChild>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Book a SaaS growth diagnosis call
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10" asChild>
                    <Link to="/case-studies">View SaaS case studies</Link>
                  </Button>
                </div>
              </AnimateIn>
              <AnimateIn delay={350}>
                <Link
                  to="/case-study/zembra"
                  className="mt-6 inline-flex items-start gap-2 text-sm text-[#cec8dd] hover:text-white"
                >
                  <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Zembra: 4× revenue in 8 months after a rebrand, a new website and reworked outbound</span>
                </Link>
              </AnimateIn>
            </div>

            <AnimateIn delay={200} className="flex-shrink-0 w-full lg:w-auto">
              <div className="relative lg:max-w-md">
                <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-75" />
                <figure className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_28px_90px_rgba(0,0,0,0.32)]">
                  <img
                    src="/saas-marketing-agency-alternative-wael-aouididi.webp"
                    alt="Wael Aouididi, SaaS marketing agency alternative for SaaS and digital founders"
                    width={1200}
                    height={630}
                    decoding="async"
                    fetchPriority="high"
                    className="aspect-[1200/630] w-full rounded-[20px] object-cover"
                  />
                </figure>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          2. WHY AGENCIES FAIL + ARE YOU READY (light)
      ══════════════════════════════════════════════ */}
      <section className="rounded-t-[32px] bg-white py-20 md:py-28 shadow-[0_-36px_90px_rgba(0,0,0,0.25)]">
        <div className="container mx-auto px-6">
          <AnimateIn delay={100} className="max-w-2xl mb-14">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              The Real Problem
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-[#11101a] leading-[1.02] mb-5">
              Why Most SaaS Marketing Agencies Fail Early-Stage Founders
            </h2>
            <p className="text-[#4d4658] text-lg leading-relaxed">
              Most agencies start with a channel. SEO agency? More content. Paid ads? More campaigns. Cold email? More sequences. That sounds useful until you see that the channel was never the problem.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mb-12">
            {[
              { label: "Vague positioning", body: "Your homepage does not explain the product fast enough for a busy buyer." },
              { label: "No trust before the CTA", body: "Your demo CTA appears before the buyer understands the value." },
              { label: "Broken tracking", body: "Your analytics do not show where people drop or which channel converts." },
              { label: "Outbound sounds generic", body: "Your cold email pitch sounds like every other SaaS founder's message." },
              { label: "Traffic lands nowhere", body: "Your paid traffic lands on a page that was never built to convert cold visitors." },
              { label: "Tactics without a system", body: "More ads. More emails. More posts. More tools. Pipeline still feels random." },
            ].map((item, i) => (
              <AnimateIn key={item.label} delay={150 + i * 60}>
                <div className="rounded-2xl border border-[#11111f]/10 bg-[#fbfbfe] p-6 h-full hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(124,60,255,0.08)] transition-all duration-300">
                  <p className="text-[11px] font-black uppercase tracking-[0.09em] text-primary mb-2">{item.label}</p>
                  <p className="text-[#4d4658] text-sm leading-relaxed">{item.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={500} className="max-w-2xl">
            <blockquote className="rounded-r-[24px] border-l-[5px] border-primary bg-[#11111f] px-8 py-7 font-display text-xl font-black leading-tight text-white shadow-[0_24px_70px_rgba(7,7,17,0.16)]">
              I do not start by asking which channel to scale. I start by asking: why would a serious buyer trust this enough to take the next step?
            </blockquote>
          </AnimateIn>

          {/* Are you ready for a SaaS marketing agency? */}
          <div id="ready" className="mt-20 md:mt-28 max-w-5xl">
            <AnimateIn delay={100} className="max-w-2xl mb-10">
              <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                Before You Sign a Retainer
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-[#11101a] leading-[1.02] mb-5">
                Are You Ready for a SaaS Marketing Agency?
              </h2>
              <p className="text-[#4d4658] text-lg leading-relaxed mb-4">
                Not if your positioning, landing page or tracking is still unclear. Most SaaS content agency retainers start at{" "}
                <a href={GRIZZLE_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  $5,000 to $10,000 a month
                </a>
                , and one agency adds{" "}
                <a href={AIMERS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  a $5,000 monthly ad spend minimum
                </a>{" "}
                on top. Pass the five checks below first, or that money buys more traffic for a page that does not convert yet.
              </p>
              <p className="text-[#4d4658] leading-relaxed">
                I gathered the prices and thresholds that agencies on the top Google lists publish. Side by side, they show who these retainers are built for.
              </p>
            </AnimateIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {agencyPricePoints.map((item, i) => (
                <AnimateIn key={item.figure} delay={150 + i * 60}>
                  <div className="rounded-2xl border border-[#11111f]/10 bg-[#fbfbfe] p-6 h-full flex flex-col hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(124,60,255,0.08)] transition-all duration-300">
                    <p className="font-display text-xl font-bold text-[#11101a] mb-2">{item.figure}</p>
                    <p className="text-[#4d4658] text-sm leading-relaxed flex-1">{item.body}</p>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      Source: {item.source}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </AnimateIn>
              ))}
            </div>

            <AnimateIn delay={200} className="max-w-2xl mb-16">
              <p className="text-[#4d4658] leading-relaxed text-sm border-l-[3px] border-primary pl-4">
                Read together, these figures describe a client with revenue, a funnel that already converts and budget for ad spend on top of the fee. One limit: agencies publish these numbers about themselves or their competitors. They are not market averages.
              </p>
            </AnimateIn>

            <AnimateIn delay={100} className="max-w-2xl mb-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#11101a] mb-3">
                Five Yes Answers Before You Pay a Retainer
              </h3>
              <p className="text-[#4d4658] leading-relaxed">
                Answer each check with yes or no. Each one is backed by a published case study.
              </p>
            </AnimateIn>

            <div className="max-w-3xl border-t border-[#11111f]/10 mb-10">
              {readinessChecks.map((item, i) => (
                <AnimateIn key={item.number} delay={150 + i * 80}>
                  <div className="grid grid-cols-[64px_1fr] gap-6 border-b border-[#11111f]/10 py-8">
                    <div className="text-[13px] font-black tracking-widest text-primary pt-1">{item.number}</div>
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#11101a] mb-2">{item.check}</h4>
                      <p className="text-[#4d4658] leading-relaxed text-[15.5px] mb-3">If not: {item.ifNot}</p>
                      <Link
                        to={item.path}
                        className="inline-flex items-start gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>{item.proof}</span>
                        <ArrowRight className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      </Link>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>

            <AnimateIn delay={200} className="max-w-2xl">
              <p className="text-[#4d4658] text-lg leading-relaxed mb-6">
                Five yes answers: you are ready to compare agencies on fit and price. Any no: fix that piece first. That is the work I do.
              </p>
              <Button variant="hero" size="lg" className="group" asChild>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book a GTM audit call
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3. WHO IT'S FOR (dark)
      ══════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <AnimateIn delay={100}>
              <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                Best Fit
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-white leading-[1.02] mb-5">
                Built for Founders Who Already Have Something Real
              </h2>
              <p className="text-[#cec8dd] text-lg leading-relaxed mb-5">
                This is for SaaS founders, digital product founders and small teams who have a real product but cannot turn attention into steady pipeline.
              </p>
              <p className="text-[#cec8dd] leading-relaxed">
                You do not need a 40-slide strategy deck. You need the right problems fixed in the right order.
              </p>
            </AnimateIn>

            <AnimateIn delay={200}>
              <div className="rounded-[26px] bg-[linear-gradient(135deg,#171021,#0d0d1a)] border border-white/10 p-7 shadow-[0_24px_70px_rgba(7,7,17,0.22)]">
                <span className="mb-4 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                  You may be a good fit if:
                </span>
                <div className="space-y-3 mb-6">
                  {fitItems.map((item) => (
                    <div key={item} className="flex items-start gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-[#e2ddf0] text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
                <Button variant="hero" size="lg" className="group w-full" asChild>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Book a GTM audit call
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          4. HOW IT WORKS (light)
      ══════════════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-6">
          <AnimateIn delay={100} className="text-center mb-14 max-w-2xl mx-auto">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              The Process
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-[#11101a] leading-[1.02]">
              The Engagement Starts With a Diagnosis, Not a Retainer
            </h2>
          </AnimateIn>

          <div className="max-w-3xl mx-auto border-t border-[#11111f]/10">
            {engagementSteps.map((step, i) => (
              <AnimateIn key={step.number} delay={150 + i * 80}>
                <div className="grid grid-cols-[64px_1fr] gap-6 border-b border-[#11111f]/10 py-8">
                  <div className="text-[13px] font-black tracking-widest text-primary pt-1">{step.number}</div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#11101a] mb-2">{step.title}</h3>
                    <p className="text-[#4d4658] leading-relaxed text-[15.5px]">{step.body}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          5. WHAT I FIX (dark)
      ══════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <AnimateIn delay={100} className="text-center mb-14">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              The Work
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-white leading-[1.02] mb-4">
              What I Fix Before Scaling Traffic
            </h2>
            <p className="text-[#cec8dd] max-w-xl mx-auto leading-relaxed">
              Positioning shapes the landing page. The landing page decides what paid ads return. Ads feed analytics, analytics guide CRO, and CRO decides pipeline. Fix them as one system and each gain carries into the next.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {fixItems.map((item, i) => (
              <AnimateIn key={item.title} delay={150 + i * 70}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 h-full flex flex-col hover:border-primary/40 hover:bg-white/[0.07] transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-5">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-[#cec8dd] text-sm leading-relaxed flex-1">{item.body}</p>
                  {item.link && (
                    <Link
                      to={item.link.path}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      {item.link.label}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          6. PROOF (light)
      ══════════════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-6">
          <AnimateIn delay={100} className="text-center mb-14">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              Real Work
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-[#11101a] leading-[1.02] mb-4">
              Four Case Studies, Each Fixed Before Scaling
            </h2>
            <p className="text-[#4d4658] max-w-xl mx-auto leading-relaxed">
              I have built and scaled SaaS products myself. You get operator context, not agency theory.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
            {proofItems.map((item, i) => (
              <AnimateIn key={item.company} delay={150 + i * 80}>
                <div className="rounded-2xl border border-[#11111f]/10 bg-[#fbfbfe] p-7 h-full hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,7,17,0.09)] transition-all duration-300">
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <span className="font-display text-xl font-bold text-[#11101a]">{item.company}</span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full whitespace-nowrap">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm font-black text-primary mb-3">{item.result}</p>
                  <p className="text-[#4d4658] text-sm leading-relaxed">{item.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <div className="max-w-6xl mx-auto mb-12 space-y-14">
            <AdsRow tone="light" id="agency-ads-title" />
            <LandingPagesGrid tone="light" id="agency-pages-title" />
          </div>

          <AnimateIn delay={500} className="text-center">
            <Button variant="outline" size="lg" className="border-[#11111f]/20 text-[#11101a] hover:border-primary/40 hover:text-primary" asChild>
              <Link to="/case-studies">
                View all case studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          7. WHY DIFFERENT + METHOD (dark)
      ══════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">

          {/* Why different */}
          <AnimateIn delay={100} className="mb-20">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              Why Different
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-white leading-[1.02] mb-8">
              One Person Connects What a Typical SaaS Agency Splits Up
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-[11px] font-black uppercase tracking-widest text-white/40 mb-4">Typical Agency</p>
                <ul className="space-y-3">
                  {[
                    "One person for content, one for ads, one for design",
                    "An account manager between you and the real work",
                    "Works best when GTM is already figured out",
                    "Channel-first thinking",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[#cec8dd] text-sm leading-relaxed">
                      <Minus className="w-4 h-4 text-white/25 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
                <p className="text-[11px] font-black uppercase tracking-widest text-primary mb-4">What I Do</p>
                <ul className="space-y-3">
                  {[
                    "One person connecting positioning, pages, acquisition, CRO and outreach",
                    "Direct execution, with no account manager in between",
                    "Fix the foundation before adding traffic",
                    "System-first thinking",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[#e2ddf0] text-sm leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimateIn>

          {/* Method */}
          <AnimateIn delay={100}>
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
              The Method
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[46px] text-white leading-[1.02] mb-5">
              Fix Trust Before Scaling Traffic
            </h2>
            <p className="text-[#cec8dd] text-lg leading-relaxed mb-10 max-w-2xl">
              Before adding traffic, I look for the trust gaps that stop people from converting. The order:
            </p>
            <div className="border-t border-white/10">
              {methodSteps.map((step, i) => (
                <AnimateIn key={step} delay={150 + i * 60}>
                  <div className="flex items-center gap-6 border-b border-white/10 py-5 hover:bg-white/[0.02] transition-colors duration-200 px-2 rounded-lg">
                    <span className="text-[13px] font-black tracking-widest text-primary min-w-[36px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display font-bold text-white">{step}</span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          8. WHEN NOT TO HIRE + FAQ (light)
      ══════════════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28" id="faq">
        <div className="container mx-auto px-6 max-w-3xl">

          {/* When not to hire */}
          <AnimateIn delay={100} className="mb-16">
            <div className="rounded-[24px] border border-[#11111f]/10 bg-[#f9f8fc] p-7 md:p-9">
              <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                Honest Filter
              </span>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[#11101a] mb-5">
                When You Should Not Hire Me
              </h2>
              <ul className="space-y-3">
                {[
                  "You want a hands-off vendor who disappears for a month and sends a report.",
                  "You want generic content at volume.",
                  "You want someone to \"just run ads\" without touching the page, offer or tracking.",
                  "You believe traffic alone will fix weak positioning.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#4d4658] text-[15px] leading-relaxed">
                    <XCircle className="w-4 h-4 text-[#11111f]/30 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[#4d4658] leading-relaxed text-sm border-l-[3px] border-primary pl-4">
                This works best when the founder is willing to fix the uncomfortable parts: the message, the page, the offer, the proof and the conversion path. That is where the gains are. If you want the full picture before we talk, the{" "}
                <Link to="/b2b-saas-marketing-strategy" className="text-primary hover:underline">B2B SaaS marketing strategy</Link>{" "}
                guide and the{" "}
                <Link to="/saas-marketing-plan" className="text-primary hover:underline">SaaS marketing plan</Link>{" "}
                cover the foundation in detail.
              </p>
            </div>
          </AnimateIn>

          {/* FAQ */}
          <AnimateIn delay={100} className="mb-10">
            <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">FAQ</span>
            <h2 className="font-display font-bold text-3xl md:text-[46px] text-[#11101a] leading-[1.02]">
              SaaS Marketing Agency FAQ
            </h2>
          </AnimateIn>

          <div className="border-t border-[#11111f]/10">
            {faqItems.map((item, index) => (
              <AnimateIn key={item.question} delay={100 + index * 40}>
                <details
                  open={index === 0}
                  className="border-b border-[#11111f]/10 py-5"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                    <h3 className="text-base font-black text-[#171421]">{item.question}</h3>
                    <Zap className="w-4 h-4 text-primary flex-shrink-0 opacity-60" />
                  </summary>
                  <p className="mt-3 text-[#5d5668] leading-relaxed text-[15.5px]">{item.answer}</p>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          9. FINAL CTA (dark)
      ══════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <AnimateIn delay={100}>
            <div className="relative rounded-3xl overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(124,60,255,0.25),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(255,91,31,0.15),transparent_50%),linear-gradient(135deg,#0f0a1a,#170920)] border border-primary/20 p-12 md:p-16 text-center shadow-[0_28px_80px_rgba(7,7,17,0.4)]">
              <span className="mb-4 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                Ready to Find the Real Growth Bottleneck?
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-5 max-w-3xl mx-auto leading-tight">
                Find out if you need an agency, or a fix first.
              </h2>
              <p className="text-[#cec8dd] mb-3 max-w-xl mx-auto leading-relaxed">
                In a short GTM audit call, you will know quickly whether I understand your problem.
              </p>
              <p className="text-[#cec8dd]/70 mb-10 max-w-xl mx-auto leading-relaxed text-sm">
                Bring your website, your current funnel and the channel you want to scale. I will tell you what is wrong, what to fix first, and whether more traffic is the next move.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="hero" size="xl" className="group" asChild>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Book a GTM audit call
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10" asChild>
                  <Link to="/case-studies">View case studies</Link>
                </Button>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <Footer hideCTA />
    </div>
  );
};

export default SaasMarketingAgency;
