import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GrowthCaseStudyPage from "@/components/case-study/GrowthCaseStudyPage";
import ResponsiveImage from "@/components/ResponsiveImage";
import { CREAM, INK, LIME } from "@/components/creative2/style";
import { focusLight } from "@/components/creative2/kit";
import oldLanding from "@/assets/screenplay-old-landing.jpg";
import newLanding from "@/assets/screenplay-hero-screenshot.png";
import oldUpload from "@/assets/screenplay-old-pricing.webp";
import oldCasting from "@/assets/screenplay-old-casting.webp";
import oldPerform from "@/assets/screenplay-old-perform.webp";
import newUpload from "@/assets/screenplay-new-upload.webp";
import newCasting from "@/assets/screenplay-new-casting.webp";
import newStudio from "@/assets/screenplay-new-studio.webp";

const Slider = ({ title, images }: { title: string; images: { label: string; src: string }[] }) => (
  <section className="py-16 md:py-20" style={{ background: INK, color: CREAM }}>
    <div className="container mx-auto max-w-6xl px-4 md:px-6">
      <p className="mb-6 text-sm font-bold uppercase tracking-widest" style={{ color: LIME }}>{title}</p>
      <div className="grid auto-cols-[86%] grid-flow-col gap-5 overflow-x-auto pb-5 md:auto-cols-[54%]">
        {images.map((image) => (
          <figure key={image.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <figcaption className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-white/80">
              {image.label}
            </figcaption>
            <ResponsiveImage
              src={image.src}
              alt={image.label}
              className="h-[420px] w-full rounded-xl bg-white object-contain object-top"
              loading="lazy"
              decoding="async"
              sizes="(min-width: 768px) 54vw, 86vw"
            />
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const CaseStudyScreenplay = () => (
  <GrowthCaseStudyPage
    client="Screenplay Performance Studio"
    title="From confusing AI tool to guided product funnel"
    description="How I reframed Screenplay Performance Studio into a step-by-step workflow users could understand, follow, and complete."
    metaTitle="Screenplay Performance Studio Case Study | Guided Funnel"
    metaDescription="How Screenplay Performance Studio was reframed from a confusing AI audio tool into a guided product funnel."
    canonical="https://www.yoursaasgrowth.com/case-study/screenplay"
    metrics={[
      { value: "Clear", label: "Product story from AI tool to workflow" },
      { value: "5 steps", label: "Upload, Casting, Perform, Paywall, Export" },
      { value: "Value first", label: "Paywall moved after engagement" },
    ]}
    problemTitle="The product worked. The experience didn’t."
    problemParagraphs={[
      "Screenplay Performance Studio had a strong product idea: helping users turn written dialogue into performed audio. But the experience around the product was not clear enough.",
      "Users could not immediately understand where to start, what the product would do for them, or what outcome they would get at the end.",
      "The product did not need more features. It needed a clearer path to value.",
    ]}
    builtTitle="From “AI audio tool” to guided screenplay performance system"
    built={[
      {
        icon: "🎯",
        title: "Product positioning",
        description:
          "Shifted the message from a broad AI audio tool to a specific screenplay performance workflow.",
      },
      {
        icon: "🧭",
        title: "User journey architecture",
        description:
          "Mapped the full product flow from first action to final outcome: Upload, Casting, Perform, Paywall, Export.",
      },
      {
        icon: "📝",
        title: "Landing page narrative",
        description:
          "Rebuilt the page around the user’s real question: how do I turn my script into something I can hear?",
      },
      {
        icon: "💳",
        title: "Funnel and paywall logic",
        description:
          "Repositioned monetization later in the journey, after users engaged with the product and understood the value.",
      },
    ]}
    proofIntro="Before: unclear AI audio tool. After: guided product funnel with a clear path from script to outcome."
    before={{
      label: "Before",
      title: "Unclear AI audio tool",
      image: oldLanding,
      alt: "Old Screenplay landing page",
      points: ["Abstract positioning", "No clear entry point", "Weak user journey", "Unclear next action"],
    }}
    after={{
      label: "After",
      title: "Guided product funnel",
      image: newLanding,
      alt: "New Screenplay landing page",
      points: ["Clear first action", "Specific screenplay use case", "Step-by-step journey", "Stronger CTA hierarchy"],
    }}
    proofCaption="The product now feels less like a tool to explore and more like a workflow to complete."
    extra={
      <>
        <Slider
          title="Old funnel"
          images={[
            { label: "Purchase first", src: oldUpload },
            { label: "Casting", src: oldCasting },
            { label: "Perform", src: oldPerform },
          ]}
        />
        <Slider
          title="New funnel"
          images={[
            { label: "Upload", src: newUpload },
            { label: "Casting", src: newCasting },
            { label: "Perform", src: newStudio },
          ]}
        />
        <section className="py-16" style={{ background: CREAM, color: INK }}>
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <p className="mb-6 text-sm font-bold uppercase tracking-widest">Related services</p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  { to: "/landing-page-for-saas", label: "SaaS landing page strategy service" },
                  { to: "/conversion-rate-optimisation-specialist", label: "SaaS conversion rate optimisation service" },
                  { to: "/saas-marketing-agency", label: "SaaS GTM strategy and positioning" },
                  { to: "/book", label: "Book a 20-min GTM Audit" },
                ] as { to: string; label: string }[]
              ).map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`group flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 p-5 text-sm font-bold transition-colors hover:bg-white ${focusLight}`}
                  >
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full" style={{ background: INK }} aria-hidden="true">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" style={{ color: LIME }} />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </>
    }
    results={[
      {
        number: "01.",
        title: "Clearer product narrative",
        description: "The product story shifted from AI audio generation to screenplay performance workflow.",
      },
      {
        number: "02.",
        title: "Stronger user progression",
        description: "The experience changed from scattered exploration into a guided sequence users could follow.",
      },
      {
        number: "03.",
        title: "Better value perception before payment",
        description: "The funnel was restructured so monetization appears after the user has moved closer to the outcome.",
      },
    ]}
    ctaTitle="If your SaaS product has value but users don’t get it, let’s fix the path."
    ctaLabel="Book a 20-min GTM Audit"
    ctaHref="/book"
    ctaSubtext="Free strategic audit. No pitch. No slides. Just actionable fixes you can implement this week."
  />
);

export default CaseStudyScreenplay;
