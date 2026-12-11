import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Mail, Route, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { Heading, focusDark, focusLight } from "@/components/creative2/kit";
import { BOOKING_URL } from "@/lib/constants";

const stats = [
  { value: "4", label: "international SaaS projects" },
  { value: "2×", label: "SaaS founder experience" },
  { value: "100%", label: "Upwork Job Success Score" },
];

const caseStudies = [
  {
    client: "Shipzzer",
    title: "Top 3 Google rankings + 50% open rate cold email engine in 90 days",
    description:
      "Full GTM rebuild for a freight forwarding SaaS. Built SEO architecture, cold email sequences, and an on-brand messaging system for container depot buyers.",
    metric: "Top 3",
    label: "Google rankings for target keywords",
    href: "/case-study/shipzzer",
    icon: Route,
  },
  {
    client: "Screenplay",
    title: "From confusing AI tool to guided product funnel",
    description:
      "Rebuilt the user experience for an AI screenplay product. Turned a scattered product flow into a guided funnel with clearer onboarding and monetization logic.",
    metric: "Guided",
    label: "product funnel from entry to export",
    href: "/case-study/screenplay",
    icon: Sparkles,
  },
  {
    client: "Zembra",
    title: "4× revenue in 8 months through full SaaS rebrand and outbound revamp",
    description:
      "Led a rebrand for a Reviews API SaaS, shifting it from technical API positioning to a clearer data-intelligence platform narrative activated through outbound.",
    metric: "4×",
    label: "revenue growth in 8 months",
    href: "/case-study/zembra",
    icon: Mail,
  },
  {
    client: "Pubrella",
    title: "3× landing page conversion through positioning and CRO",
    description:
      "Overhauled a SaaS landing page with clearer messaging, reduced friction, better trust signals, and a sharper CTA hierarchy.",
    metric: "3×",
    label: "visit-to-signup conversion lift",
    href: "/case-study/pubrella",
    icon: BarChart3,
  },
  {
    client: "Write Your Book",
    title: "Meta Ads case study: £0.22 per landing page view",
    description:
      "How a creative angle change cut Write Your Book’s cost per landing page view to £0.22 and lifted CTR to 2.86%.",
    metric: "£0.22",
    label: "cost per landing page view",
    href: "/case-study/write-your-book",
    icon: BarChart3,
  },
];

const connects: { to: string; label: string; description: string }[] = [
                  {
                    to: "/saas-marketing-agency",
                    label: "GTM strategy and positioning",
                    description: "Align messaging, channels, and conversion around one clear buyer and offer before scaling spend.",
                  },
                  {
                    to: "/landing-page-for-saas",
                    label: "SaaS landing page strategy",
                    description: "Fix the conversion point that sits at the end of every acquisition channel — organic, paid, or outbound.",
                  },
                  {
                    to: "/conversion-rate-optimisation-specialist",
                    label: "SaaS CRO service",
                    description: "Diagnose and fix conversion gaps across the full funnel path with a prioritised action list.",
                  },
                  {
                    to: "/cold-email-for-saas",
                    label: "Cold email for SaaS",
                    description: "Build a repeatable outbound system with proper infrastructure, sequencing, and qualified pipeline weekly.",
                  }];

const CaseStudies = () => {
  return (
    <div className="min-h-screen overflow-x-clip font-body" style={{ background: INK }}>
      <Navigation />

      <main>
        {/* Hero, cream */}
        <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40" style={{ background: CREAM, color: INK }}>
          <div className="absolute -right-24 top-16 h-80 w-80 rounded-full" style={{ background: LIME, opacity: 0.35, filter: "blur(90px)" }} aria-hidden="true" />
          <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
            <p className="mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.06em]" style={{ background: LIME, color: INK }}>
              Portfolio
            </p>
            <h1 className="leading-[0.95] tracking-[-0.03em]">
              <span className="block text-[clamp(3rem,7vw,5.75rem)] leading-[0.95]" style={HEAVY}>SaaS Growth</span>
              <span className="mt-2 block text-[clamp(2.6rem,5.6vw,5rem)] leading-[1.02]" style={SERIF}>Case Studies</span>
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed md:text-xl" style={{ color: "#333" }}>
              Real results from B2B SaaS marketing and growth projects. Rebrands, landing page
              optimization, cold email systems, SEO architecture, and full GTM rebuilds.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`}
                style={{ background: INK }}
              >
                Book a 20-min GTM Audit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#featured-work"
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-semibold transition-colors hover:bg-black/5 ${focusLight}`}
                style={{ border: `1.5px solid ${INK}` }}
              >
                View case studies
              </a>
            </div>
          </div>
        </section>

        {/* Stats, ink */}
        <section className="py-14 md:py-20" style={{ background: INK, color: CREAM }}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <ul className="grid gap-4 md:grid-cols-3">
              {stats.map((stat, i) => (
                <li
                  key={stat.label}
                  className={i === 0 ? "rounded-2xl p-6 md:p-7" : "rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7"}
                  style={i === 0 ? { background: LIME, color: INK } : undefined}
                >
                  <strong className="block text-5xl leading-none tracking-tight md:text-6xl" style={{ ...HEAVY, color: i === 0 ? INK : LIME }}>
                    {stat.value}
                  </strong>
                  <span className={`mt-3 block text-base ${i === 0 ? "" : "text-white/75"}`}>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured work, cream */}
        <section id="featured-work" className="section-padding scroll-mt-20" style={{ background: CREAM, color: INK }}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-12 md:mb-16">
              <Heading id="featured-work-title" eyebrow="Featured work" line1="Four different growth problems," line2="one connected GTM lens" dark={false} />
            </div>

            <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              {caseStudies.map((item) => (
                <li key={item.client}>
                  <Link
                    to={item.href}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/60 px-6 pb-6 pt-7 text-left transition-transform duration-300 hover:-translate-y-1 md:px-8 ${focusLight}`}
                  >
                    <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: INK }} aria-hidden="true" />
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <p className="text-sm font-bold uppercase tracking-widest">{item.client}</p>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: INK }} aria-hidden="true">
                        <item.icon className="h-5 w-5" style={{ color: LIME }} />
                      </span>
                    </div>
                    <h3 className="text-2xl leading-tight tracking-tight md:text-3xl" style={HEAVY}>
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed" style={{ color: "#333" }}>
                      {item.description}
                    </p>
                    <div className="mt-7 flex items-end gap-4 border-t border-black/10 pt-6">
                      <strong className="rounded-xl px-3 py-1 text-3xl leading-none tracking-tight md:text-4xl" style={{ ...HEAVY, background: LIME }}>
                        {item.metric}
                      </strong>
                      <span className="pb-1 text-sm" style={{ color: "#333" }}>{item.label}</span>
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold underline-offset-4 group-hover:underline">
                      View case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How the work connects, ink */}
        <section className="section-padding" style={{ background: INK, color: CREAM }}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <Heading id="connects-title" eyebrow="How the work connects" line1="Every case study maps back" line2="to a repeatable GTM system" dark />
            <p className="mt-8 max-w-4xl text-lg leading-relaxed text-white/75">
              Each project starts from the same diagnostic: what is the highest-leverage problem stopping this SaaS from generating qualified pipeline? The answer shapes everything — whether the work starts with positioning, a landing page rebuild, cold email infrastructure, or paid traffic alignment.
            </p>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-white/75">
              Shipzzer needed SEO architecture and a cold outbound engine. Screenplay needed funnel clarity before users could complete a workflow. Zembra needed repositioning before the messaging could drive revenue. Pubrella needed conversion fixes before more traffic would produce better results. Different starting points, one connected approach.
            </p>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {connects.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.08] ${focusDark}`}
                  >
                    <h3 className="text-lg leading-snug" style={HEAVY}>{item.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold" style={{ color: LIME }}>
                      Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About, cream */}
        <section className="section-padding" style={{ background: CREAM, color: INK }}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <Heading id="about-title" eyebrow="About" line1="Built by a 2× SaaS founder" line2="who's been in your shoes" dark={false} />
            <p className="mt-8 max-w-4xl text-lg leading-relaxed" style={{ color: "#333" }}>
              I've founded, scaled, and sold SaaS products. I've run positioning, messaging, landing
              pages, SEO, cold email, paid ads, and analytics. These case studies represent real
              client work, not theory or templates.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
