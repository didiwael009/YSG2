import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { ArrowRight, Check, Download, Star, ExternalLink, X, Play } from "lucide-react";
import { Link } from "react-router-dom";
import ResponsiveImage from "@/components/ResponsiveImage";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { focusDark, focusLight } from "@/components/creative2/kit";

import metaAdsDashboard from "@/assets/meta-ads-dashboard.png";
import adCreative1 from "@/assets/ad-creative-1.jpg";
import adCreative2 from "@/assets/ad-creative-2.jpg";
import adCreative3 from "@/assets/ad-creative-3.jpg";
import adCreative4 from "@/assets/ad-creative-4.jpg";

const bottlenecks = [
  {
    step: "01",
    title: "Tracking",
    subtitle: "Meta doesn't see the buyer",
    description: "Events are messy. We fix Pixel + CAPI, set value events, and stop optimising for vanity clicks.",
  },
  {
    step: "02",
    title: "Targeting",
    subtitle: "Audiences are broad, signals are weak",
    description: "We build lookalikes from real buyers and stack behaviours (ATC, product views, time) across 0–7–30 days.",
  },
  {
    step: "03",
    title: "Creative",
    subtitle: "Fatigue kills after 72 hours",
    description: "New concepts every two weeks with anti-fatigue rules. Hooks that lift CTR while CPA drops.",
  },
];

const sprintItems = [
  {
    title: "Tracking that tells the truth",
    description: "Pixel + CAPI, value conversions, clean attribution. EMQ monitored.",
  },
  {
    title: "Signal-based targeting",
    description: "Buyers → lookalikes, behaviour stacking, staged retargeting.",
  },
  {
    title: "Creative rotation",
    description: "4 concepts × 3 variations (static/motion/UGC-style) every 2 weeks.",
  },
  {
    title: "Daily steering",
    description: "Rules for budgets, swaps, and tests. Weekly summary.",
  },
];

const caseStudies: {
  client: string;
  details: string;
  metrics: { label: string; before: string; after: string }[];
  actions: string;
  caseStudyLink?: string;
  highlight?: string;
}[] = [
  {
    client: "DTC Skincare",
    details: "AOV £48, £15k/mo",
    metrics: [
      { label: "ROAS (Meta 7-day click)", before: "1.2", after: "3.1" },
      { label: "CPA", before: "£42", after: "£23" },
    ],
    actions: "CAPI gateway, buyers LAL 1-2%, UGC 'routine 30s'.",
  },
  {
    client: "Growapp",
    details: "SaaS B2B Free Trial",
    metrics: [
      { label: "Cost per Lead", before: "£30+", after: "£3–£7" },
      { label: "Trial requests (6 months)", before: "—", after: "847" },
      { label: "Warm traffic CPV", before: "—", after: "£0.20–£0.35" },
    ],
    actions: "Killed generic lead form → direct Trial offer. Split campaigns (warm/prospecting/tests). Fixed tracking, monitored frequency caps, scaled winners +30% every 2 days.",
    caseStudyLink: "/case-study/growapp",
    highlight: "73% lower CPL vs. industry average",
  },
];

const auditReviewItems = [
  "Tracking stack (Pixel, CAPI, events & attribution)",
  "Buyer signals (audiences, sequencing)",
  "Creative fit (hooks, fatigue, cadence)",
];

const creatives = [
  { src: adCreative1, alt: "Feed ad creative - square format" },
  { src: adCreative2, alt: "Concept creative - product showcase" },
  { src: adCreative3, alt: "Split comparison creative" },
  { src: adCreative4, alt: "Story ad creative - vertical format" },
];

const videoReferences = [
  {
    title: "One Great Book startup ad",
    handle: "@wael.metaads",
    status: "Featured",
    format: "Main Shorts reference",
    youtubeUrl: "https://youtube.com/shorts/775cuQpyzd8?feature=share",
    thumbnail: "https://img.youtube.com/vi/775cuQpyzd8/hqdefault.jpg",
  },
  {
    title: "UGC script teardown",
    handle: "@wael.metaads",
    status: "Active",
    format: "Shorts reference 2",
    youtubeUrl: "https://youtube.com/shorts/HnxBXKyFiQI",
    thumbnail: "https://img.youtube.com/vi/HnxBXKyFiQI/hqdefault.jpg",
  },
  {
    title: "Creative rotation 101",
    handle: "@wael.metaads",
    status: "Active",
    format: "Shorts reference 3",
    youtubeUrl: "https://youtube.com/shorts/PGUHcI72MdU?feature=share",
    thumbnail: "https://img.youtube.com/vi/PGUHcI72MdU/hqdefault.jpg",
  },
];

const staticImageReferences = [
  {
    slot: 1,
    title: "Structured authority book",
    src: "/meta-ads-references/one-great-book-structured-authority.webp",
    alt: "One Great Book static ad showing a structured authority book concept",
  },
  {
    slot: 2,
    title: "Built from real expertise",
    src: "/meta-ads-references/one-great-book-expertise.webp",
    alt: "One Great Book static ad showing a founder writing from real expertise",
  },
  {
    slot: 3,
    title: "Manual notes vs outline",
    src: "/meta-ads-references/one-great-book-manual-vs-outline.webp",
    alt: "One Great Book static ad comparing manual notes with a clear outline",
  },
  {
    slot: 4,
    title: "Build your preview",
    src: "/meta-ads-references/one-great-book-preview-toggle.webp",
    alt: "One Great Book static ad showing off versus on preview positioning",
  },
];

/* Two-line charte title (heavy, then serif italic) for sections without an eyebrow. */
const Title = ({ id, line1, line2 }: { id: string; line1: string; line2?: string }) => (
  <h2 id={id} className="leading-[0.95] tracking-[-0.03em]">
    <span className="block text-5xl md:text-6xl lg:text-7xl" style={HEAVY}>{line1}</span>
    {line2 && <span className="mt-1 block text-5xl md:text-6xl lg:text-7xl" style={SERIF}>{line2}</span>}
  </h2>
);

const fadeUp = (delay: number) => ({ animationDelay: `${delay}ms`, animationFillMode: "forwards" as const });

const inkButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`;
const outlineButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 font-semibold transition-colors hover:bg-black/5 ${focusLight}`;
const limeButton = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`;

const MetaAds = () => {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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

  const closeModal = () => {
    setShowLeadModal(false);
    setSubmitted(false);
  };

  return (
    <main id="main" className="min-h-screen overflow-x-clip" style={{ background: INK }}>
      <Navigation />

      {/* Hero Section (cream) */}
      <section aria-labelledby="meta-title" className="relative overflow-hidden font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4 pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: Text content */}
            <div>
              <p
                className="mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.06em] animate-fade-up opacity-0"
                style={{ background: LIME, color: INK, ...fadeUp(50) }}
              >
                Meta Ads
              </p>
              <h1 id="meta-title" className="leading-[0.95] tracking-[-0.03em] animate-fade-up opacity-0" style={fadeUp(100)}>
                <span className="block text-[clamp(3rem,7vw,5.75rem)] leading-[0.95]" style={HEAVY}>Buyer-led</span>
                <span className="mt-2 block text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.02]" style={SERIF}>acquisition.</span>
              </h1>
              <p className="mt-7 max-w-[52ch] text-lg leading-relaxed md:text-xl animate-fade-up opacity-0" style={{ color: "#333", ...fadeUp(180) }}>
                Meta ads optimized for <span style={{ color: INK }}>real demand</span> — not traffic. Tuned to purchase-level signals, not CPM or clicks.
              </p>

              {/* Stats Row */}
              <div className="mt-9 flex flex-wrap gap-x-10 gap-y-6 animate-fade-up opacity-0" style={fadeUp(260)}>
                <div>
                  <p className="text-5xl tracking-tight md:text-6xl" style={HEAVY}>+38%</p>
                  <p className="mt-2 text-sm" style={{ color: "#555" }}>Conversion rate</p>
                </div>
                <div>
                  <p className="text-5xl tracking-tight md:text-6xl" style={HEAVY}>−26%</p>
                  <p className="mt-2 text-sm" style={{ color: "#555" }}>CPA reduction</p>
                </div>
                <div>
                  <p className="text-5xl tracking-tight md:text-6xl" style={HEAVY}>11</p>
                  <p className="mt-2 text-sm" style={{ color: "#555" }}>Active accounts</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap animate-fade-up opacity-0" style={fadeUp(340)}>
                <button type="button" className={inkButton} style={{ background: INK }} onClick={() => scrollToSection("audit")}>
                  Get a 30-min audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={outlineButton}
                  style={{ border: `1.5px solid ${INK}` }}
                  onClick={() => setShowLeadModal(true)}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Meta Ads Playbook
                </button>
              </div>

              <p className="mt-6 text-xs animate-fade-up opacity-0" style={{ color: "#555", ...fadeUp(420) }}>
                Attribution: Meta 7-day click. Results vary by offer, spend, and seasonality.
              </p>
            </div>

            {/* Right: macOS-style Proof Snapshot card */}
            <div className="relative animate-fade-up opacity-0" style={fadeUp(300)}>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_30px_60px_-25px_#0007]">
                  {/* Window title bar */}
                  <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3">
                    <div className="flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-500" />
                      <span className="h-3 w-3 rounded-full bg-yellow-500" />
                      <span className="h-3 w-3 rounded-full bg-green-500" />
                    </div>
                    <span className="ml-2 text-sm" style={{ color: "#555" }}>Proof Snapshot</span>
                  </div>

                  {/* Dashboard content */}
                  <div className="p-2">
                    <ResponsiveImage
                      src={metaAdsDashboard}
                      alt="Meta Ads Manager Dashboard showing campaign performance"
                      className="w-full rounded-lg"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>

                {/* Floating CPC badge */}
                <div className="absolute -bottom-4 -right-1 rounded-xl px-5 py-3 shadow-xl sm:-right-4" style={{ background: INK, color: CREAM }}>
                  <p className="text-xs uppercase tracking-wide text-white/70">CPC</p>
                  <p className="text-xl" style={{ ...HEAVY, color: LIME }}>€0.19</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Gallery (ink) */}
      <section aria-labelledby="meta-video-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 flex max-w-6xl flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-widest" style={{ color: LIME }}>Video portfolio</p>
              <Title id="meta-video-title" line1="Vertical video that" line2="scrolls win" />
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Three vertical formats engineered for Reels, Shorts, and TikTok. Hook in 2s, payoff in 15.
            </p>
          </div>

          <div className="mx-auto mb-12 grid max-w-6xl gap-5 md:grid-cols-3">
            {videoReferences.map((video) => {
              const featured = video.status === "Featured";
              return (
                <article
                  key={video.title}
                  className={`rounded-2xl border bg-white/[0.04] p-4 ${featured ? "border-[#c6f432]/60" : "border-white/10"}`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="h-10 w-10 shrink-0 rounded-full border border-white/15" style={{ background: featured ? LIME : "rgba(255,255,255,0.1)" }} />
                      <div className="min-w-0">
                        <p className="text-xs text-white/60">{video.handle}</p>
                        <h3 className="truncate text-base leading-tight" style={HEAVY}>{video.title}</h3>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                        featured ? "border-transparent" : "border-white/15 bg-white/5 text-white/80"
                      }`}
                      style={featured ? { background: LIME, color: INK } : undefined}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: featured ? INK : LIME }} />
                      {video.status}
                    </span>
                  </div>

                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${video.title} on YouTube Shorts`}
                    className={`group relative block aspect-[9/16] max-h-[420px] overflow-hidden rounded-xl border border-white/10 bg-white/5 ${focusDark}`}
                  >
                    <img
                      src={video.thumbnail}
                      alt={`${video.title} YouTube thumbnail`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black">
                      Shorts
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="flex h-16 w-16 items-center justify-center rounded-full shadow-[0_8px_30px_#0008] transition-transform duration-300 group-hover:scale-105"
                        style={{ background: LIME, color: INK }}
                      >
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="absolute bottom-4 left-4 right-4">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        {video.format}
                      </span>
                      <span className="block text-lg leading-tight text-white" style={HEAVY}>{video.title}</span>
                    </span>
                  </a>
                </article>
              );
            })}
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
            {creatives.map((creative, index) => (
              <div
                key={index}
                className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-white/25"
              >
                <ResponsiveImage
                  src={creative.src}
                  alt={creative.alt}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Static Image References (ink, continues the gallery) */}
      <section className="px-4 pb-20 font-body md:pb-28" style={{ background: INK, color: CREAM }}>
        <div className="container px-0">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-widest" style={{ color: LIME }}>Static image references</p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {staticImageReferences.map((reference) => (
                <div
                  key={reference.slot}
                  className={`group relative aspect-[9/16] overflow-hidden rounded-2xl border bg-white/[0.04] ${
                    reference.src ? "border-white/10" : "border-dashed border-white/20"
                  }`}
                >
                  {reference.src ? (
                    <img
                      src={reference.src}
                      alt={reference.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full flex-col items-center justify-center p-5 text-center">
                      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sm" style={{ ...HEAVY, color: LIME }}>
                        {reference.slot}
                      </span>
                      <p className="text-sm font-semibold">Image placeholder</p>
                      <p className="mt-1 text-xs text-white/60">Vertical ad reference</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Your Spend Underperforms (cream) */}
      <section aria-labelledby="meta-why-title" className="section-padding font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 flex max-w-6xl flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <Title id="meta-why-title" line1="Why your spend" line2="underperforms" />
            <p className="max-w-md text-base leading-relaxed md:text-lg" style={{ color: "#333" }}>Three bottlenecks we remove</p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {bottlenecks.map((item) => (
              <div key={item.step} className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-6 md:p-8">
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: INK }} aria-hidden="true" />
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="text-4xl leading-none" style={HEAVY}>{item.step}</span>
                  <span style={{ color: "#555" }}>·</span>
                  <span className="text-xl" style={HEAVY}>{item.title}</span>
                </div>
                <p className="mb-3 text-2xl leading-snug" style={SERIF}>{item.subtitle}</p>
                <p className="text-base leading-relaxed" style={{ color: "#333" }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proving Sprint Section (ink) */}
      <section aria-labelledby="meta-sprint-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 flex max-w-6xl flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <Title id="meta-sprint-title" line1="Proving" line2="sprint" />
            <p className="max-w-md text-base leading-relaxed text-white/75 md:text-lg">Truth and traction in 30 days — or walk away free</p>
          </div>

          <div className="mx-auto mb-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
            {sprintItems.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/25 md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: LIME, color: INK }}>
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: LIME }}>Step {index + 1}</span>
                </div>
                <h3 className="mb-2 text-2xl leading-tight" style={HEAVY}>{item.title}</h3>
                <p className="text-base leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button type="button" className={limeButton} style={{ background: LIME, color: INK }} onClick={() => scrollToSection("audit")}>
              Run the sprint
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Proof Section (cream) */}
      <section id="proof" aria-labelledby="meta-proof-title" className="section-padding scroll-mt-20 font-body" style={{ background: CREAM, color: INK }}>
        <div className="container px-4">
          <div className="mx-auto mb-12 flex max-w-6xl flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <Title id="meta-proof-title" line1="Proof" />
            <p className="max-w-md text-2xl leading-snug md:text-3xl" style={SERIF}>Results that are hard to miss</p>
          </div>

          <div className="mx-auto max-w-6xl">
            {/* Traffic Efficiency Metric */}
            <div className="mx-auto mb-12 max-w-2xl rounded-2xl border border-black/10 bg-white/60 p-6 text-center md:p-8">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: "#555" }}>Traffic efficiency metric</p>
              <p className="mb-2 text-5xl tracking-tight md:text-6xl" style={HEAVY}>£0.19</p>
              <p className="mb-1 text-2xl" style={SERIF}>CPC</p>
              <p className="mb-6 text-base" style={{ color: "#333" }}>
                CTR 2.86% · Conversion rate 4.00% (Dec 2025). Used to feed audiences and reduce CPA.
              </p>
              <Link to="/case-study/write-your-book" className={inkButton} style={{ background: INK }}>
                See Full Case Study
              </Link>
            </div>

            {/* Dashboard Screenshot */}
            <div className="mb-16 overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-3 md:p-4">
              <ResponsiveImage
                src={metaAdsDashboard}
                alt="Meta Ads Manager Dashboard showing campaign performance"
                className="w-full rounded-xl"
                loading="lazy"
                decoding="async"
                sizes="100vw"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {caseStudies.map((study) => (
                <div key={study.client} className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-6 md:p-8">
                  <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: INK }} aria-hidden="true" />
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl md:text-3xl" style={HEAVY}>{study.client}</h3>
                    {study.highlight && (
                      <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: LIME, color: INK }}>
                        {study.highlight}
                      </span>
                    )}
                  </div>
                  <p className="mb-6" style={{ color: "#555" }}>{study.details}</p>

                  <div className="mb-6 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-black/15">
                          <th className="py-2 text-left font-medium" style={{ color: "#555" }}>Metric</th>
                          <th className="py-2 text-right font-medium" style={{ color: "#555" }}>Before</th>
                          <th className="py-2 text-right font-medium" style={{ color: "#555" }}>After</th>
                        </tr>
                      </thead>
                      <tbody>
                        {study.metrics.map((metric) => (
                          <tr key={metric.label} className="border-b border-black/10">
                            <td className="py-3">{metric.label}</td>
                            <td className="py-3 text-right" style={{ color: "#555" }}>{metric.before}</td>
                            <td className="py-3 text-right text-base" style={HEAVY}>{metric.after}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="mb-4 text-sm" style={{ color: "#333" }}>
                    <span style={{ color: INK }}>Actions:</span> {study.actions}
                  </p>

                  {study.caseStudyLink && (
                    <Link
                      to={study.caseStudyLink}
                      className={`inline-flex items-center gap-2 rounded-sm text-sm font-bold underline decoration-[#c6f432] decoration-2 underline-offset-4 ${focusLight}`}
                    >
                      View full case study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Review Section (ink) */}
      <section aria-labelledby="meta-review-title" className="section-padding font-body" style={{ background: INK, color: CREAM }}>
        <div className="container px-4">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <Title id="meta-review-title" line1="Client's" line2="review" />
              <div className="mt-6 flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6" style={{ fill: LIME, color: LIME }} aria-hidden="true" />
                ))}
                <span className="ml-2 text-lg" style={HEAVY}>5.0</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <p className="mb-6 text-xl leading-snug md:text-2xl" style={SERIF}>
                "Wael is solid. He's a rare Upwork contractor who goes the extra mile and delivers more than originally promised. He was constantly thinking about my funnel improvements and how to get more customers and clicks—sharing ideas and insights proactively. He gave me some great ideas to optimise my funnel and was very thorough. I'd recommend him if you want to optimise your Meta ad spend or your funnel. You want him on your team."
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-medium text-white/70">— Upwork Client</p>
                <a
                  href="https://www.upwork.com/freelancers/~0172dd07fc1cdd655c?promobnr=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-sm text-sm font-bold transition-opacity hover:opacity-80 ${focusDark}`}
                  style={{ color: LIME }}
                >
                  Verify on Upwork
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Modal */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 font-body">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal} />

          {/* Modal */}
          <div
            className="relative w-full max-w-md rounded-2xl border border-black/10 p-6 shadow-[0_30px_80px_-30px_#000a] animate-fade-up md:p-8"
            style={{ background: CREAM, color: INK }}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close Meta Ads playbook form"
              className={`absolute right-4 top-4 rounded-sm transition-opacity hover:opacity-70 ${focusLight}`}
              style={{ color: "#555" }}
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: LIME, color: INK }}>
                    <Download className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-3xl leading-tight" style={HEAVY}>Meta Ads Playbook 2026</h3>
                  <p style={{ color: "#333" }}>
                    Get my full playbook — tracking, targeting, creative rotation & budget rules. Drop your details below.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <Input
                    placeholder="Your name"
                    aria-label="Your name"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="border-black/15 bg-white text-[#0e0e0e] placeholder:text-black/40"
                  />
                  <Input
                    type="email"
                    placeholder="Your email"
                    aria-label="Your email"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="border-black/15 bg-white text-[#0e0e0e] placeholder:text-black/40"
                  />
                  <button type="submit" className={`${inkButton} w-full`} style={{ background: INK }}>
                    Download the Playbook
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </button>
                </form>

                <p className="mt-4 text-center text-xs" style={{ color: "#555" }}>
                  No spam. Just the playbook.
                </p>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ background: LIME, color: INK }}>
                  <Check className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-3xl leading-tight" style={HEAVY}>You're in 🎯</h3>
                <p className="mb-6" style={{ color: "#333" }}>
                  Click below to download your playbook.
                </p>
                <div className="flex flex-col gap-3">
                  <a href="/wael-growth-playbook-2026.pdf" download="Meta_Ads_Playbook_2026.pdf" className={`${inkButton} w-full`} style={{ background: INK }}>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download PDF
                  </a>
                  <button type="button" onClick={closeModal} className={`${outlineButton} w-full`} style={{ border: `1.5px solid ${INK}` }}>
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
};

export default MetaAds;
