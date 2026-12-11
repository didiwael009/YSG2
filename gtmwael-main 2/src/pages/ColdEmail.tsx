import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Target, Mail, Shield, BarChart3, Settings, Rocket, MessageSquare, Crosshair, HelpCircle, WifiOff } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BOOKING_URL } from "@/lib/constants";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { focusDark, focusLight } from "@/components/creative2/kit";

const whoFor = [
  "B2B SaaS",
  "~10–100 employees",
  "Real ACV",
  "Founder/VP Sales engaged",
];

const whoNotFor = [
  "Messy CRM",
  "No dedicated sending domain",
  "Chasing miracles",
  "Consumer targets",
];

const problems = [
  {
    title: "Targeting is too wide",
    description: '"CEOs, SaaS, US" is invisible.',
    icon: Crosshair,
  },
  {
    title: "Offer is fuzzy",
    description: "No clear problem → outcome → next step.",
    icon: HelpCircle,
  },
  {
    title: "Deliverability is ignored",
    description: "If it doesn't land, nothing else matters.",
    icon: WifiOff,
  },
];

const whatIDo = [
  {
    title: "ICP with zero guesswork",
    icon: Target,
    description: "Lists built from firmographics, tech stack, and buying signals. Lawful sources. No junk scrape.",
  },
  {
    title: "Messages that make decisions",
    icon: Mail,
    description: "Short, problem → outcome. Each email earns the next one.",
  },
  {
    title: "Deliverability that matters",
    icon: Shield,
    description: "SPF, DKIM, DMARC, dedicated domains, progressive warm‑up, hygiene, reputation monitoring.",
  },
  {
    title: "Learning loops",
    icon: BarChart3,
    description: "Start small. Observe weekly signals. Tune angles, CTAs, timing. No trends, just what works.",
  },
];


const caseStudies = [
  {
    company: "Zembra",
    type: "SaaS • US",
    headline: "4× Revenue",
    tags: ["8 Months", "4X Revenue"],
    description: "Rebuilt outbound from scratch for data/AI buyers. New ICP targeting, signal-driven lists, and SDR enablement. Outcomes: 4× revenue in 8 months with consistent messaging aligned to how technical buyers actually evaluate.",
  },
  {
    company: "GrowApp",
    type: "SaaS • UK",
    headline: "50% Open Rate",
    tags: ["Cold Outreach", "Signal Lists"],
    description: "Designed and executed cold email campaigns from zero. Built ICP lists using buying signals, ran A/B tests on sequences, and optimized deliverability. Achieved 50% open rates with clean, targeted outbound.",
  },
  {
    company: "Shipzzer",
    type: "Logistics • US",
    headline: "7% Reply Rate",
    tags: ["50% Open Rate", "7% Reply Rate"],
    description: "Built outbound assets SDRs actually use. Signal-driven targeting, short sequences, and deliverability-first setup. Achieved 50% open rate and 7% reply rate by aligning outreach with what buyers actually look for.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "GTM Audit",
    subtitle: "20 min",
    icon: MessageSquare,
    description: "ICP focus, first angles, buying signals.",
  },
  {
    step: "02",
    title: "Set‑up",
    icon: Settings,
    description: "Domains, authentication, sequences, tracking.",
  },
  {
    step: "03",
    title: "Run",
    icon: Rocket,
    description: "Controlled sends, continuous testing, data-driven reviews.",
  },
];

const faqs = [
  {
    question: "Do you guarantee meetings?",
    answer: "No. We track inbox rate, relevance, and reply quality. If those stay weak, we stop.",
  },
  {
    question: "Is this spam?",
    answer: "No. B2B only, lawful sources, one‑click opt‑out, respectful pacing.",
  },
  {
    question: 'How fast is "fast"?',
    answer: "Expect up to 2 months for warm-up and reputation. We avoid shortcuts that burn domains.",
  },
  {
    question: "What do you need from us?",
    answer: "Dedicated domain(s), ICP clarity, CRM hygiene, and someone who takes calls.",
  },
];

const BODY = { color: "#333" };
const MUTED = { color: "#555" };

/** Two-line creative-2 title (heavy, then serif italic), same scale as the kit Heading, without an eyebrow. */
const Title = ({ id, line1, line2, className = "" }: { id: string; line1: string; line2: string; className?: string }) => (
  <h2 id={id} className={`leading-[0.95] tracking-[-0.03em] ${className}`}>
    <span className="block text-5xl md:text-6xl lg:text-7xl" style={HEAVY}>{line1}</span>
    <span className="mt-1 block text-5xl md:text-6xl lg:text-7xl" style={SERIF}>{line2}</span>
  </h2>
);

const ColdEmail = () => {
  return (
    <main id="main" className="min-h-screen overflow-x-clip" style={{ background: INK }}>
      <Navigation />

      {/* Hero Section */}
      <section aria-labelledby="ce-title" className="relative overflow-hidden font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4 pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-4xl text-center">
            <Link
              to="/"
              className={`mb-8 inline-flex items-center gap-2 rounded-sm text-sm transition-colors hover:text-black ${focusLight}`}
              style={MUTED}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>

            <h1 id="ce-title" className="animate-fade-up tracking-[-0.03em] opacity-0" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
              <span className="block text-[clamp(3rem,7vw,5.75rem)] leading-[0.95]" style={HEAVY}>Cold Email Engine</span>
              <span className="mt-2 block text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.02]" style={SERIF}>for B2B SaaS</span>
            </h1>

            <p
              className="mx-auto mt-7 max-w-2xl animate-fade-up text-lg leading-relaxed opacity-0 md:text-xl"
              style={{ ...BODY, animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              Signal‑first outbound that produces useful replies without "growth hacks".
            </p>

            <div className="mt-9 animate-fade-up opacity-0" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
              <a
                href="/book"
                className={`group inline-flex min-h-12 items-center gap-2 rounded-xl px-7 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`}
                style={{ background: INK }}
              >
                Book a 20‑minute GTM Audit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Outbound Usually Fails */}
      <section aria-labelledby="ce-fails-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Title id="ce-fails-title" line1="Why Outbound" line2="Usually Fails" />
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {problems.map((problem, index) => (
              <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: LIME, color: INK }}>
                  <problem.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-2xl leading-tight" style={HEAVY}>{problem.title}</h3>
                <p className="text-base leading-relaxed text-white/75">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What I Actually Do */}
      <section aria-labelledby="ce-do-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Title id="ce-do-title" line1="What I Actually Do" line2="(No Cadence Promises)" />
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
            {whatIDo.map((item, index) => (
              <div key={index} className="flex items-start gap-5 rounded-2xl border border-black/10 bg-white/60 p-6 md:p-8">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl" style={{ background: INK, color: LIME }}>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="mb-2 text-2xl leading-tight" style={HEAVY}>{item.title}</h3>
                  <p className="text-base leading-relaxed" style={BODY}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-6xl rounded-2xl p-6 md:p-8" style={{ background: INK, color: CREAM }}>
            <p className="text-lg leading-snug md:text-xl">
              <span style={{ ...SERIF, color: LIME }}>Warm‑up reality:</span> Plan for up to 2 months before any volume push. Reputation first.
            </p>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section aria-labelledby="ce-proof-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Title id="ce-proof-title" line1="Proof" line2="(Sober, Verifiable)" />
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((study, index) => (
              <div key={index} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: LIME }} aria-hidden="true" />
                <div className="mb-4">
                  <h3 className="text-2xl" style={HEAVY}>{study.company}</h3>
                  <p className="text-sm text-white/60">{study.type}</p>
                </div>
                <p className="mb-4 text-4xl leading-none tracking-tight md:text-5xl" style={{ ...HEAVY, color: LIME }}>{study.headline}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {study.tags.map((tag, i) => (
                    <span key={i} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-white/75">{study.description}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-6xl text-sm text-white/55">
            Detailed metrics are shown live in the audit. Screenshots are redacted.
          </p>
        </div>
      </section>

      {/* How We Work */}
      <section aria-labelledby="ce-how-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4">
          <div className="mx-auto mb-8 max-w-3xl md:mb-12">
            <Title id="ce-how-title" line1="How We" line2="Work" />
          </div>

          <ol className="mx-auto max-w-3xl">
            {processSteps.map((step, index) => (
              <li
                key={index}
                className={`py-10 ${index !== processSteps.length - 1 ? "border-b border-black/10" : ""}`}
              >
                <div className="flex items-start gap-5 md:gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl" style={{ background: INK, color: LIME }}>
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={MUTED}>Step {step.step}</p>
                    <h3 className="mb-1 text-2xl leading-tight md:text-3xl" style={HEAVY}>
                      {step.title}
                      {step.subtitle && (
                        <span className="ml-2 text-lg" style={{ ...SERIF, color: "#555" }}>({step.subtitle})</span>
                      )}
                    </h3>
                    <p className="text-base leading-relaxed" style={BODY}>{step.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mx-auto mt-6 max-w-3xl text-sm" style={MUTED}>
            No weekly commitment is promised or required. We adjust based on indicators.
          </p>
        </div>
      </section>

      {/* Example Email Format */}
      <section aria-labelledby="ce-email-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto mb-10 max-w-2xl md:mb-12">
            <Title id="ce-email-title" line1="Example Email" line2="Format (Redacted)" />
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="break-words rounded-2xl border border-white/10 bg-white/[0.04] p-6 font-mono text-sm md:p-8">
              <p className="mb-4 text-white/75">
                <span style={{ color: LIME }}>Subject:</span> {"{{trigger}}"} at {"{{company}}"}
              </p>

              <p className="mb-4 text-white/75">
                <span style={{ color: LIME }}>Body (≤ 60 words):</span>
              </p>

              <p className="leading-relaxed" style={{ color: CREAM }}>
                Noticed {"{{specific signal}}"}. Teams in {"{{peer group}}"} hit {"{{problem}}"} when {"{{context}}"}.
              </p>
              <p className="mt-3 leading-relaxed" style={{ color: CREAM }}>
                I help them get {"{{outcome}}"} without {"{{unwanted tradeoff}}"}.
              </p>
              <p className="mt-3 leading-relaxed" style={{ color: CREAM }}>
                Worth a quick look? If yes, I'll send the 2‑line approach; if not, I'll close the loop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section aria-labelledby="ce-faq-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4">
          <div className="mx-auto mb-10 max-w-3xl md:mb-12">
            <Title id="ce-faq-title" line1="Frequently" line2="Asked" />
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-2xl border border-black/10 bg-white/60 p-6">
                <h3 className="mb-2 text-xl leading-tight" style={HEAVY}>{faq.question}</h3>
                <p className="text-base leading-relaxed" style={BODY}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section aria-labelledby="ce-cta-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Title id="ce-cta-title" line1="Book a 20‑minute" line2="GTM Audit" className="mb-8" />

            <a
              href="/book"
              className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`}
              style={{ background: LIME, color: INK }}
            >
              Book Your GTM Audit
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          {/* Footer CTA copy, kept from the shared footer and restyled here */}
          <div className="mx-auto mt-16 max-w-2xl border-t border-white/10 pt-12 text-center">
            <h2 className="mb-4 text-3xl leading-tight md:text-4xl">
              <span className="text-[1em]" style={HEAVY}>Ready to</span> <span className="text-[1em]" style={SERIF}>Scale?</span>
            </h2>
            <p className="mb-8 text-white/75">
              Let's build a GTM system that actually converts.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`}
              style={{ background: LIME, color: INK }}
            >
              Book a Call
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <Footer hideCTA />
    </main>
  );
};

export default ColdEmail;
