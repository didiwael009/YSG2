import { useState } from "react";
import { ExternalLink, Star, Download, Check, X, Search, LayoutTemplate, ArrowRight, Target } from "lucide-react";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScreenplaySlider from "@/components/ScreenplaySlider";
import AnimateIn from "@/components/AnimateIn";
import ResponsiveImage from "@/components/ResponsiveImage";
import { BOOKING_URL } from "@/lib/constants";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { Heading, focusDark, focusLight } from "@/components/creative2/kit";
import landingClarrio from "@/assets/landing-clarrio.jpg";
import landingZembra from "@/assets/landing-zembra.png";
import landingBottlenexus from "@/assets/landing-bottlenexus.jpg";
import landingShipzzer from "@/assets/landing-shipzzer.jpg";
import landingPubwrite from "@/assets/landing-pubwrite.jpg";
import pubrellaScreenshot from "@/assets/pubrella-screenshot.jpg";
import playbookCover from "@/assets/landing-page-playbook-3d.png";
import playbookPreview1 from "@/assets/playbook-preview-1.png";
import playbookPreview2 from "@/assets/playbook-preview-2.png";
import playbookPreview3 from "@/assets/playbook-preview-3.png";

const portfolioProjects = [
  {
    title: "Pubrella",
    description: "Full SaaS rebrand — brand identity, positioning, and conversion-optimised landing page.",
    result: "3× visit → signup conversion",
    link: "https://pubrella.com/",
    cover: pubrellaScreenshot,
  },
  {
    title: "BottleNexus",
    description: "Alcohol DTC technology — Oversaw rebrand and page design direction.",
    result: "Complete brand repositioning",
    link: "https://www.behance.net/gallery/211674227/Landing-Page",
    cover: landingBottlenexus,
  },
  {
    title: "Zembra",
    description: "Reviews API platform — Led product positioning and page strategy.",
    result: "Clearer value prop, higher engagement",
    link: "https://zembra.io",
    cover: landingZembra,
  },
  {
    title: "Clarrio.ai",
    description: "Healthcare AI platform — Directed messaging and conversion flow.",
    result: "Structured demo funnel",
    link: "https://clarrio.ai",
    cover: landingClarrio,
  },
  {
    title: "Shipzzer",
    description: "Depot management SaaS — Led positioning and page strategy.",
    result: "SEO top 3 + conversion uplift",
    link: "https://shipzzer.com",
    cover: landingShipzzer,
  },
];

/* Charte tokens for this page */
const BODY_LIGHT = { color: "#333" };
const MUTED_LIGHT = { color: "#555" };
const inkButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`;
const outlineInkButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-semibold transition-colors hover:bg-black/5 ${focusLight}`;
const limeButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`;
const inputLight = "h-12 rounded-xl border-black/15 bg-white text-base text-[#0e0e0e] placeholder:text-[#555] focus-visible:ring-[#0e0e0e] focus-visible:ring-offset-0";
const inputDark = "h-12 rounded-xl border-white/15 bg-white/[0.06] text-base text-white placeholder:text-white/55 focus-visible:ring-[#c6f432] focus-visible:ring-offset-0";

const LandingPageConversion = () => {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: "", email: "", company: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      await supabase.from("playbook_leads").insert({
        name: leadForm.name,
        email: leadForm.email,
      });
    } catch {
      // Keep the download flow working even if the optional lead backend is unavailable.
    }
    setSubmitted(true);
  };

  const openLeadModal = () => setShowLeadModal(true);

  return (
    <main id="main" className="min-h-screen overflow-x-clip" style={{ background: INK }}>
      <Navigation />

      {/* ══════════════════════════════════════════════
          1. HERO — Playbook-focused (cream)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-title" className="relative overflow-hidden font-body" style={{ background: CREAM, color: INK }}>
        <div className="container mx-auto px-4 pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* Text */}
            <div className="min-w-0">
              <AnimateIn delay={100}>
                <p
                  className="mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.06em]"
                  style={{ background: LIME, color: INK }}
                >
                  Free Playbook
                </p>
              </AnimateIn>
              <AnimateIn delay={150}>
                <h1 id="lp-title" className="leading-[0.95] tracking-[-0.03em]">
                  <span className="block text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95]" style={HEAVY}>Fix Your Landing Page</span>{" "}
                  <span className="mt-2 block text-[clamp(2.2rem,5.2vw,4.75rem)] leading-[1.02]" style={SERIF}>Before Spending Money on Ads</span>
                </h1>
              </AnimateIn>
              <AnimateIn delay={200}>
                <p className="mt-7 max-w-[52ch] text-lg leading-relaxed md:text-xl" style={BODY_LIGHT}>
                  The exact framework I use to turn confusing SaaS landing pages into demo-generating funnels.
                </p>
              </AnimateIn>
              <AnimateIn delay={250}>
                <ul className="mt-8 space-y-3">
                  {[
                    "Diagnose why visitors don't convert",
                    "Structure a landing page that drives demos",
                    "Fix the 5 mistakes killing most SaaS funnels",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base md:text-lg">
                      <span
                        className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
                        style={{ background: INK, color: LIME }}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimateIn>
              <AnimateIn delay={300}>
                <div className="mt-9">
                  <button type="button" className={inkButton} style={{ background: INK }} onClick={openLeadModal}>
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Download the Free Playbook
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-sm italic" style={MUTED_LIGHT}>
                    Takes 10 minutes to read.
                  </p>
                </div>
              </AnimateIn>
            </div>

            {/* Book mockup */}
            <AnimateIn delay={200} className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-[12%] rounded-full" style={{ background: LIME, opacity: 0.55, filter: "blur(60px)" }} aria-hidden="true" />
                <ResponsiveImage
                  src={playbookCover}
                  alt="Landing Page Playbook 2026 — Free download"
                  width={1024}
                  height={1024}
                  className="relative h-auto w-64 cursor-pointer drop-shadow-2xl transition-transform duration-500 hover:scale-105 md:w-80 lg:w-96"
                  onClick={openLeadModal}
                  decoding="async"
                  sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 256px"
                />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          2. WHAT YOU'LL LEARN (ink)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-inside-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container mx-auto px-4">
          <AnimateIn delay={100} className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Heading id="lp-inside-title" eyebrow="What's Inside" line1="Inside the" line2="Landing Page Playbook" dark />
          </AnimateIn>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Landing Page Diagnosis Framework",
                desc: "How to identify the exact reason visitors don't convert.",
              },
              {
                icon: LayoutTemplate,
                title: "Messaging Structure That Converts",
                desc: "The narrative structure used in high-performing SaaS landing pages.",
              },
              {
                icon: Target,
                title: "Conversion Flow Blueprint",
                desc: "How to structure a page so visitors naturally move toward demo or signup.",
              },
            ].map((card, i) => (
              <AnimateIn key={i} delay={150 + i * 100} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl leading-none" style={{ ...HEAVY, color: LIME }}>{String(i + 1).padStart(2, "0")}</span>
                    <card.icon className="h-6 w-6" style={{ color: LIME }} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl leading-tight" style={HEAVY}>{card.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/75">{card.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3. PLAYBOOK PREVIEW (cream)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-preview-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container mx-auto px-4">
          <AnimateIn delay={100} className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Heading id="lp-preview-title" eyebrow="Sneak Peek" line1="Preview" line2="the Playbook" dark={false} />
          </AnimateIn>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { img: playbookPreview1, label: "Landing Page Teardown" },
              { img: playbookPreview2, label: "Funnel Diagram" },
              { img: playbookPreview3, label: "Messaging Framework" },
            ].map((preview, i) => (
              <AnimateIn key={i} delay={150 + i * 100}>
                <div className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <ResponsiveImage
                      src={preview.img}
                      alt={preview.label}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <p className="text-lg" style={HEAVY}>{preview.label}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={500} className="mt-12 text-center">
            <button type="button" className={outlineInkButton} style={{ border: `1.5px solid ${INK}` }} onClick={openLeadModal}>
              <Download className="h-5 w-5" aria-hidden="true" />
              Get the Full Playbook
            </button>
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          4. TESTIMONIAL (ink)
      ══════════════════════════════════════════════ */}
      <section aria-label="Testimonial" className="section-padding-sm font-body" style={{ background: INK, color: CREAM }}>
        <div className="container mx-auto max-w-4xl px-4">
          <AnimateIn delay={100}>
            <figure className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-10">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <div className="flex gap-0.5" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5" style={{ fill: LIME, color: LIME }} />
                  ))}
                </div>
                <span className="text-sm font-bold uppercase tracking-widest" style={{ color: LIME }}>5.0 on Upwork</span>
              </div>
              <blockquote className="text-xl leading-snug md:text-2xl" style={SERIF}>
                "Wael acted as a growth partner. We started with positioning, brand messaging and copy; then traffic (Meta Ads) with clean tracking; then analytics-led CRO. With this trust–traffic–analytics approach and a refreshed landing, our <span className="underline decoration-[#c6f432] decoration-2 underline-offset-4">visit → signup conversion improved by about 3×</span>. Easy to work with and fast."
              </blockquote>
              <figcaption className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-white/60 sm:flex-row sm:items-center sm:gap-4">
                <span className="font-semibold text-white">Pubrella · Early-Stage GTM</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>Jan – Feb 2026</span>
              </figcaption>
            </figure>
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          5. PORTFOLIO AS PROOF (cream)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-work-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container mx-auto px-4">
          <AnimateIn delay={100} className="mx-auto mb-12 max-w-6xl md:mb-16">
            <Heading id="lp-work-title" eyebrow="Real Work" line1="These frameworks come" line2="from real SaaS projects" dark={false} />
          </AnimateIn>

          {/* Screenplay Performance Studio — special card */}
          <AnimateIn delay={150} className="mx-auto mb-12 max-w-6xl">
            <div className="relative overflow-hidden rounded-3xl p-6 md:p-12" style={{ background: INK, color: CREAM }}>
              <div className="flex flex-col items-center gap-10 lg:flex-row">
                <div className="min-w-0 flex-1 space-y-5">
                  <span className="inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ background: LIME, color: INK }}>
                    GTM Launch · Landing Page + Funnel + Product UI/UX
                  </span>
                  <h3 className="text-3xl leading-tight tracking-tight md:text-4xl" style={HEAVY}>
                    Screenplay Performance Studio
                  </h3>
                  <p className="max-w-lg text-base leading-relaxed text-white/75">
                    AI tool for screenwriters — reads scenes aloud with emotion and pacing. Optimised the full funnel end-to-end: landing page, onboarding, and product dashboard UI/UX.
                  </p>
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-widest" style={{ color: LIME }}>What I did</h4>
                    <ul className="space-y-2 text-sm text-white/75 md:text-base">
                      {[
                        "Pulled the interactive demo into the hero — visitors hear the product within 3 seconds",
                        "Rewrote the headline from feature-speak to an emotional question",
                        "Restructured the full funnel: hero → proof → CTA",
                        "Optimised the product dashboard UI/UX",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-0.5" style={{ color: LIME }} aria-hidden="true">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="https://screenplayperformancestudio.com/landing.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-white/10 ${focusDark}`}
                  >
                    View Live Site <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ScreenplaySlider />
              </div>
            </div>
          </AnimateIn>

          {/* Project grid */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioProjects.map((project, i) => (
              <AnimateIn key={i} delay={200 + i * 80}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block rounded-2xl ${focusLight}`}
                >
                  <div className="overflow-hidden rounded-2xl border border-black/10 bg-white/60 transition-colors duration-300 group-hover:border-black/30">
                    <div className="aspect-[16/10] overflow-hidden">
                      <ResponsiveImage
                        src={project.cover}
                        alt={project.title}
                        width={960}
                        height={600}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                    <div className="space-y-2 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl tracking-tight" style={HEAVY}>{project.title}</h3>
                        <ExternalLink className="h-4 w-4 flex-shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </div>
                      <p className="text-sm leading-relaxed" style={BODY_LIGHT}>{project.description}</p>
                      <p className="inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ background: LIME, color: INK }}>{project.result}</p>
                    </div>
                  </div>
                </a>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          6. INLINE LEAD CAPTURE FORM (ink)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-get-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container mx-auto max-w-lg px-4">
          <AnimateIn delay={100} className="mb-10 text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: LIME, color: INK }}>
              <Download className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 id="lp-get-title" className="text-5xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
              <span className="text-[1em]" style={HEAVY}>Get the</span>{" "}
              <span className="text-[1em]" style={SERIF}>Playbook</span>
            </h2>
            <p className="mt-4 text-base text-white/75 md:text-lg">
              Drop your details and I'll send it straight over.
            </p>
          </AnimateIn>

          <AnimateIn delay={200}>
            {!submitted ? (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <Input
                  placeholder="Your name"
                  aria-label="Your name"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                  className={inputDark}
                />
                <Input
                  type="email"
                  placeholder="Your email"
                  aria-label="Your email"
                  value={leadForm.email}
                  onChange={(e) => setLeadForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  className={inputDark}
                />
                <Input
                  placeholder="Company (optional)"
                  aria-label="Company optional"
                  value={leadForm.company}
                  onChange={(e) => setLeadForm(prev => ({ ...prev, company: e.target.value }))}
                  className={inputDark}
                />
                <button type="submit" className={`${limeButton} w-full`} style={{ background: LIME, color: INK }}>
                  Send Me the Playbook
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <p className="text-center text-xs text-white/55">
                  No spam. Just the playbook.
                </p>
              </form>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ background: LIME, color: INK }}>
                  <Check className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-3xl" style={HEAVY}>You're in 🎯</h3>
                <p className="mb-6 text-white/75">Click below to download your playbook.</p>
                <a
                  href="/wael-landing-page-playbook-2026.pdf"
                  download="Landing_Page_Playbook_2026.pdf"
                  className={limeButton}
                  style={{ background: LIME, color: INK }}
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            )}
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          7. FINAL CTA (cream)
      ══════════════════════════════════════════════ */}
      <section aria-labelledby="lp-final-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container mx-auto px-4">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-black/10 bg-white/60 px-6 py-12 text-center md:p-16">
            <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: LIME }} aria-hidden="true" />
            <AnimateIn delay={100}>
              <h2 id="lp-final-title" className="mx-auto mb-6 max-w-3xl leading-[1.02] tracking-[-0.03em]">
                <span className="block text-3xl md:text-5xl" style={HEAVY}>If your landing page confuses visitors,</span>{" "}
                <span className="mt-1 block text-3xl md:text-5xl" style={SERIF}>nothing else will fix your funnel.</span>
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed md:text-base" style={BODY_LIGHT}>
                Related reading:{" "}
                <a
                  href="/blog/ai-conversion-rate-optimization-saas"
                  className={`rounded-sm font-semibold underline decoration-[#c6f432] decoration-2 underline-offset-4 ${focusLight}`}
                  style={{ color: INK }}
                >
                  AI Conversion Rate Optimization for SaaS
                </a>
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button type="button" className={inkButton} style={{ background: INK }} onClick={openLeadModal}>
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Download the Playbook
                </button>
                <a href="/book" className={outlineInkButton} style={{ border: `1.5px solid ${INK}` }}>
                  Book a Call
                </a>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Footer CTA, restyled in the charte (same copy and link as the shared footer block) */}
      <section aria-labelledby="lp-footer-cta-title" className="section-padding-sm font-body" style={{ background: INK, color: CREAM }}>
        <div className="container mx-auto flex max-w-2xl flex-col items-center px-4 text-center">
          <h2 id="lp-footer-cta-title" className="text-4xl leading-tight tracking-[-0.02em] md:text-5xl">
            <span className="text-[1em]" style={HEAVY}>Ready to</span> <span className="text-[1em]" style={SERIF}>Scale?</span>
          </h2>
          <p className="mt-4 text-lg text-white/75">
            Let's build a GTM system that actually converts.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${limeButton} mt-8`}
            style={{ background: LIME, color: INK }}
          >
            Book a Call
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </section>
      <Footer hideCTA />

      {/* ══════════════════════════════════════════════
          LEAD CAPTURE MODAL (from hero/preview CTA)
      ══════════════════════════════════════════════ */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Landing Page Playbook 2026"
            className="relative max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl p-6 font-body shadow-2xl sm:p-8"
            style={{ background: CREAM, color: INK }}
          >
            <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: LIME }} aria-hidden="true" />
            <button
              onClick={() => { setShowLeadModal(false); setSubmitted(false); }}
              aria-label="Close landing page playbook form"
              className={`absolute right-4 top-4 rounded-full p-1 transition-colors hover:bg-black/5 ${focusLight}`}
              style={MUTED_LIGHT}
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: INK, color: LIME }}>
                    <Download className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 pr-8 text-2xl tracking-tight" style={HEAVY}>Landing Page Playbook 2026</h3>
                  <p style={BODY_LIGHT}>
                    Get my full playbook — positioning, messaging, structure & conversion tactics.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <Input
                    placeholder="Your name"
                    aria-label="Your name"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className={inputLight}
                  />
                  <Input
                    type="email"
                    placeholder="Your email"
                    aria-label="Your email"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className={inputLight}
                  />
                  <button type="submit" className={`${inkButton} w-full`} style={{ background: INK }}>
                    Send Me the Playbook
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </form>

                <p className="mt-4 text-center text-xs" style={MUTED_LIGHT}>
                  No spam. Just the playbook.
                </p>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ background: INK, color: LIME }}>
                  <Check className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-3xl" style={HEAVY}>You're in 🎯</h3>
                <p className="mb-6" style={BODY_LIGHT}>Click below to download your playbook.</p>
                <div className="flex flex-col gap-3">
                  <a
                    href="/wael-landing-page-playbook-2026.pdf"
                    download="Landing_Page_Playbook_2026.pdf"
                    className={inkButton}
                    style={{ background: INK }}
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Download PDF
                  </a>
                  <button
                    type="button"
                    className={outlineInkButton}
                    style={{ border: `1.5px solid ${INK}` }}
                    onClick={() => { setShowLeadModal(false); setSubmitted(false); }}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default LandingPageConversion;
