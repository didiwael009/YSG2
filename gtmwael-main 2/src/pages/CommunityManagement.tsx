import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResponsiveImage from "@/components/ResponsiveImage";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { focusDark } from "@/components/creative2/kit";

import cmShipzzerCollage from "@/assets/cm-shipzzer-collage.jpg";
import cmShipzzerRow from "@/assets/cm-shipzzer-row.png";
import cmShipzzerInvoices from "@/assets/cm-shipzzer-invoices.jpg";
import cmShipzzerTracking from "@/assets/cm-shipzzer-tracking.png";
import cmShipzzerRepair from "@/assets/cm-shipzzer-repair.jpg";
import cmClarrio1 from "@/assets/cm-clarrio-1.png";
import cmClarrio2 from "@/assets/cm-clarrio-2.png";
import cmFoodcost from "@/assets/cm-foodcost.jpg";
import cmPublrella1 from "@/assets/cm-pubrella-1.jpg";
import cmPublrella2 from "@/assets/cm-pubrella-2.jpg";

const clients = [
  {
    name: "Shipzzer",
    category: "Logistics SaaS",
    description: "B2B social content for a container depot management platform — product storytelling, feature launches, and brand awareness posts designed to educate and convert depot managers.",
    images: [
      { src: cmShipzzerCollage, alt: "Shipzzer content collage", aspect: "aspect-[16/9]" },
      { src: cmShipzzerRow, alt: "Shipzzer social posts", aspect: "aspect-[16/5]" },
      { src: cmShipzzerInvoices, alt: "Shipzzer invoices feature post", aspect: "aspect-square" },
      { src: cmShipzzerTracking, alt: "Shipzzer tracking feature post", aspect: "aspect-square" },
      { src: cmShipzzerRepair, alt: "Shipzzer repair time post", aspect: "aspect-square" },
    ],
  },
  {
    name: "Clarrio.ai",
    category: "HealthTech AI",
    description: "Brand storytelling for a healthcare AI platform — character-driven visuals and rebranding narratives that humanize complex medical technology.",
    images: [
      { src: cmClarrio1, alt: "Clarrio character post", aspect: "aspect-square" },
      { src: cmClarrio2, alt: "Clarrio rebrand announcement", aspect: "aspect-[16/9]" },
    ],
  },
  {
    name: "Pubrella",
    category: "Content SaaS",
    description: "Scroll-stopping creatives for a long-form writing tool — bold hooks and punchy messaging to stand out against AI-writing noise.",
    images: [
      { src: cmPublrella1, alt: "Pubrella ad creative", aspect: "aspect-[3/4]" },
      { src: cmPublrella2, alt: "Pubrella boxing ad", aspect: "aspect-[3/4]" },
    ],
  },
  {
    name: "Live Inventory",
    category: "FoodTech",
    description: "Launch content for a food cost automation tool — clean, trust-building visuals that explain a complex product in one glance.",
    images: [
      { src: cmFoodcost, alt: "Live Inventory food cost post", aspect: "aspect-square" },
    ],
  },
];

const CommunityManagement = () => {
  return (
    <main id="main" className="min-h-screen overflow-x-clip" style={{ background: INK }}>
      <Navigation />

      {/* Hero */}
      <section aria-labelledby="cm-title" className="relative overflow-hidden font-body" style={{ background: CREAM, color: INK }}>
        <div className="container mx-auto px-4 pb-20 pt-32 text-center md:pb-28 md:pt-40">
          <p
            className="mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.06em]"
            style={{ background: LIME, color: INK }}
          >
            B2B Content Creation
          </p>
          <h1 id="cm-title" className="leading-[0.95] tracking-[-0.03em]">
            <span className="block text-[clamp(3rem,7vw,5.75rem)] leading-[0.95]" style={HEAVY}>Content That</span>
            <span className="mt-2 block text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.02]" style={SERIF}>Builds Trust</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed md:text-xl" style={{ color: "#333" }}>
            B2B social content that educates, builds credibility, and drives pipeline — designed for SaaS founders who need their LinkedIn and socials to actually work.
          </p>
        </div>
      </section>

      {/* Client Sections */}
      {clients.map((client, ci) => {
        const dark = ci % 2 === 0;
        const frame = `overflow-hidden rounded-2xl border ${dark ? "border-white/10 bg-white/[0.04]" : "border-black/10 bg-white/60"}`;
        const headingId = `cm-client-${ci}`;
        return (
          <section
            key={client.name}
            aria-labelledby={headingId}
            className="section-padding font-body"
            style={dark ? { background: INK, color: CREAM } : { background: CREAM, color: INK }}
          >
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-6xl">
                {/* Client header */}
                <div className="mb-10 md:mb-12">
                  <span
                    className="mb-4 block text-sm font-bold uppercase tracking-widest"
                    style={dark ? { color: LIME } : undefined}
                  >
                    {client.category}
                  </span>
                  <h2 id={headingId} className="text-5xl leading-[0.95] tracking-[-0.03em] md:text-6xl" style={HEAVY}>
                    {client.name}
                  </h2>
                  <p
                    className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-white/75" : ""}`}
                    style={dark ? undefined : { color: "#333" }}
                  >
                    {client.description}
                  </p>
                </div>

                {/* Images grid */}
                {client.name === "Shipzzer" ? (
                  <div className="space-y-6">
                    {/* Wide collage images */}
                    <div className={frame}>
                      <ResponsiveImage src={client.images[0].src} alt={client.images[0].alt} className="w-full h-auto" loading="lazy" decoding="async" sizes="100vw" />
                    </div>
                    <div className={frame}>
                      <ResponsiveImage src={client.images[1].src} alt={client.images[1].alt} className="w-full h-auto" loading="lazy" decoding="async" sizes="100vw" />
                    </div>
                    {/* Square grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {client.images.slice(2).map((img, i) => (
                        <div key={i} className={`${frame} aspect-square`}>
                          <ResponsiveImage src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" sizes="(min-width: 640px) 33vw, 100vw" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : client.name === "Pubrella" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                    {client.images.map((img, i) => (
                      <div key={i} className={`${frame} aspect-[3/4]`}>
                        <ResponsiveImage src={img.src} alt={img.alt} className="w-full h-full object-cover object-top" loading="lazy" decoding="async" sizes="(min-width: 640px) 50vw, 100vw" />
                      </div>
                    ))}
                  </div>
                ) : client.name === "Clarrio.ai" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className={`${frame} aspect-square`}>
                      <ResponsiveImage src={client.images[0].src} alt={client.images[0].alt} className="w-full h-full object-cover" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" />
                    </div>
                    <div className={`${frame} aspect-square md:aspect-auto`}>
                      <ResponsiveImage src={client.images[1].src} alt={client.images[1].alt} className="w-full h-full object-cover" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" />
                    </div>
                  </div>
                ) : (
                  <div className="max-w-lg">
                    <div className={`${frame} aspect-square`}>
                      <ResponsiveImage src={client.images[0].src} alt={client.images[0].alt} className="w-full h-full object-cover" loading="lazy" decoding="async" sizes="(min-width: 640px) 512px, 100vw" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section aria-labelledby="cm-cta-title" className="section-padding-sm font-body" style={{ background: INK, color: CREAM }}>
        <div className="container mx-auto flex flex-col items-center px-4 text-center">
          <h2 id="cm-cta-title" className="leading-[0.95] tracking-[-0.03em]">
            <span className="block text-4xl md:text-5xl lg:text-6xl" style={HEAVY}>Need B2B Content</span>
            <span className="mt-1 block text-4xl md:text-5xl lg:text-6xl" style={SERIF}>That Converts?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Let's build a content engine that positions your brand and drives pipeline.
          </p>
          <a
            href="/book"
            className={`group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`}
            style={{ background: LIME, color: INK }}
          >
            Book a Call
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default CommunityManagement;
