import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResponsiveImage from "@/components/ResponsiveImage";
import { CREAM, HEAVY, INK, LIME, SERIF } from "@/components/creative2/style";
import { focusDark, focusLight } from "@/components/creative2/kit";
import { BOOKING_URL } from "@/lib/constants";
import { ArrowRight, Check, X } from "lucide-react";

type Metric = { value: string; label: string };
type TextBlock = { icon: string; title: string; description: ReactNode };
type ProofSide = { label: string; title: string; image: string; alt: string; points: string[] };
type Result = { number: string; title: string; description: string };

type Props = {
  client: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  metrics: Metric[];
  problemTitle: string;
  problemParagraphs: string[];
  builtTitle: string;
  built: TextBlock[];
  proofIntro: string;
  before: ProofSide;
  after: ProofSide;
  proofCaption: string;
  extra?: ReactNode;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  results: Result[];
  ctaTitle: string;
  ctaLabel: string;
  ctaSubtext: string;
  /** Text/JSX rendered above the CTA title — used for money-page back-links */
  ctaPreamble?: ReactNode;
  /** If provided, the CTA button links internally via <Link> instead of Calendly */
  ctaHref?: string;
};

const useDocumentMeta = (title: string, description: string, canonical: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
      const created = !el;
      if (!el) {
        if (selector.startsWith("link")) {
          el = document.createElement("link");
          (el as HTMLLinkElement).rel = "canonical";
        } else {
          el = document.createElement("meta");
          const match = selector.match(/\[(name|property)="([^"]+)"\]/);
          if (match) (el as HTMLMetaElement).setAttribute(match[1], match[2]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
      return { el, created };
    };

    const created: HTMLElement[] = [];
    const track = (result: { el: HTMLElement; created: boolean }) => {
      if (result.created) created.push(result.el);
    };

    track(setMeta('meta[name="description"]', "content", description));
    track(setMeta('link[rel="canonical"]', "href", canonical));
    track(setMeta('meta[property="og:title"]', "content", title));
    track(setMeta('meta[property="og:description"]', "content", description));
    track(setMeta('meta[property="og:url"]', "content", canonical));
    track(setMeta('meta[property="og:type"]', "content", "article"));
    track(setMeta('meta[name="twitter:card"]', "content", "summary_large_image"));

    return () => {
      document.title = previousTitle;
      created.forEach((el) => el.remove());
    };
  }, [title, description, canonical]);
};

/* Creative-2 charte: sections alternate cream and ink, lime accents, heavy + serif italic headings. */
const Eyebrow = ({ children, dark }: { children: ReactNode; dark: boolean }) => (
  <p className="mb-4 text-sm font-bold uppercase tracking-widest" style={dark ? { color: LIME } : undefined}>{children}</p>
);

/** Links passed in as copy keep their words; only their colour follows the section. */
const linksOnInk = "[&_a]:!text-[#c6f432] [&_a]:underline [&_a]:decoration-[#c6f432]/50 [&_a]:underline-offset-4";
const linksOnCream = "[&_a]:!text-[#0e0e0e] [&_a]:underline [&_a]:decoration-[#c6f432] [&_a]:decoration-2 [&_a]:underline-offset-4";

const section = (dark: boolean) => ({ background: dark ? INK : CREAM, color: dark ? CREAM : INK });

const GrowthCaseStudyPage = ({
  client,
  title,
  description,
  metaTitle,
  metaDescription,
  canonical,
  metrics,
  problemTitle,
  problemParagraphs,
  builtTitle,
  built,
  proofIntro,
  before,
  after,
  proofCaption,
  extra,
  testimonial,
  results,
  ctaTitle,
  ctaLabel,
  ctaSubtext,
  ctaPreamble,
  ctaHref,
}: Props) => {
  useDocumentMeta(metaTitle, metaDescription, canonical);

  // With a testimonial (ink), results go cream; without one, results go ink. The CTA takes the other tone.
  const resultsDark = !testimonial;
  const ctaDark = !resultsDark;
  const ctaClass = ctaDark
    ? `group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-base font-bold hover:brightness-95 ${focusDark}`
    : `group mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl px-7 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`;
  const ctaStyle = ctaDark ? { background: LIME, color: INK } : { background: INK };

  return (
    <div className="min-h-screen overflow-x-clip font-body" style={{ background: INK }}>
      <Navigation />

      <main>
        {/* Hero, cream */}
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40" style={section(false)}>
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full" style={{ background: LIME, opacity: 0.35, filter: "blur(90px)" }} aria-hidden="true" />
          <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
            <Link
              to="/case-studies"
              className={`mb-10 inline-flex rounded-sm text-sm font-semibold underline-offset-4 hover:underline ${focusLight}`}
              style={{ color: "#333" }}
            >
              ← Back to case studies
            </Link>
            <div>
              <p className="mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.06em]" style={{ background: LIME, color: INK }}>
                {client}
              </p>
            </div>
            <h1 className="max-w-5xl text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.03em]" style={HEAVY}>
              {title}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed md:text-xl" style={{ color: "#333" }}>
              {description}
            </p>
          </div>
        </section>

        {/* Metrics, ink */}
        <section className="py-14 md:py-20" style={section(true)}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <ul className="grid gap-4 md:grid-cols-3">
              {metrics.map((metric, i) => (
                <li
                  key={metric.label}
                  className={i === 0 ? "rounded-2xl p-6 md:p-7" : "rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7"}
                  style={i === 0 ? { background: LIME, color: INK } : undefined}
                >
                  <strong className="block text-5xl leading-none tracking-tight" style={{ ...HEAVY, color: i === 0 ? INK : LIME }}>
                    {metric.value}
                  </strong>
                  <span className={`mt-4 block text-base leading-snug ${i === 0 ? "" : "text-white/75"}`}>{metric.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Problem, cream */}
        <section className="section-padding" style={section(false)}>
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <Eyebrow dark={false}>The problem</Eyebrow>
            <h2 className="text-4xl leading-[1] tracking-[-0.02em] md:text-6xl" style={HEAVY}>{problemTitle}</h2>
            <div className="mt-8 grid gap-6 text-lg leading-relaxed" style={{ color: "#333" }}>
              {problemParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* What I built, ink */}
        <section className="section-padding" style={section(true)}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <Eyebrow dark>What I built</Eyebrow>
            <h2 className="max-w-4xl text-4xl leading-[1] tracking-[-0.02em] md:text-6xl" style={HEAVY}>{builtTitle}</h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {built.map((item, i) => (
                <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl leading-none" style={{ ...HEAVY, color: LIME }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full text-2xl" style={{ background: LIME }} aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl leading-tight" style={HEAVY}>{item.title}</h3>
                  <p className={`mt-3 text-base leading-relaxed text-white/75 ${linksOnInk}`}>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visual proof, cream */}
        <section className="section-padding" style={section(false)}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow dark={false}>Visual proof</Eyebrow>
                <h2 className="leading-[0.95] tracking-[-0.03em]">
                  <span className="block text-5xl md:text-6xl" style={HEAVY}>The before/after</span>
                  <span className="mt-1 block text-5xl md:text-6xl" style={SERIF}>transformation</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed md:text-lg" style={{ color: "#333" }}>{proofIntro}</p>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[1fr_auto_1fr]">
              {[before, after].map((side, index) => {
                const isAfter = index === 1;
                return (
                  <article key={side.label} className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-4 md:p-5">
                    <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: isAfter ? LIME : INK }} aria-hidden="true" />
                    <div className="mb-4 mt-1 flex items-center justify-between gap-4">
                      <span
                        className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]"
                        style={isAfter ? { background: LIME, color: INK } : { background: INK, color: CREAM }}
                      >
                        {side.label}
                      </span>
                      <span className="text-right text-sm font-bold">{side.title}</span>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
                      <ResponsiveImage
                        src={side.image}
                        alt={side.alt}
                        className="h-[380px] w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 1024px) 45vw, 100vw"
                      />
                    </div>
                    <ul className="mt-5 grid gap-3">
                      {side.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "#333" }}>
                          {isAfter ? (
                            <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full" style={{ background: INK }}>
                              <Check className="h-3 w-3" style={{ color: LIME }} aria-hidden="true" />
                            </span>
                          ) : (
                            <X className="mt-0.5 h-4 w-4 flex-none" style={{ color: "#777" }} aria-hidden="true" />
                          )}
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
              <div
                className="order-none hidden h-12 w-12 items-center justify-center self-center rounded-full text-2xl lg:col-start-2 lg:row-start-1 lg:flex"
                style={{ ...HEAVY, background: INK, color: LIME }}
                aria-hidden="true"
              >
                →
              </div>
            </div>
            <p className="mt-5 text-center text-sm" style={{ color: "#555" }}>{proofCaption}</p>
          </div>
        </section>

        {extra}

        {testimonial && (
          <section className="section-padding" style={section(true)}>
            <div className="container mx-auto max-w-4xl px-4 md:px-6">
              <Eyebrow dark>Client testimonial</Eyebrow>
              <figure>
                <blockquote className="text-3xl leading-snug md:text-4xl" style={SERIF}>
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 text-sm">
                  <span className="h-px w-10" style={{ background: LIME }} aria-hidden="true" />
                  <span>
                    <span className="block font-bold">{testimonial.author}</span>
                    <span className="block text-white/60">{testimonial.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        {/* Results */}
        <section className="section-padding" style={section(resultsDark)}>
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <Eyebrow dark={resultsDark}>Results summary</Eyebrow>
            <h2 className="leading-[0.95] tracking-[-0.03em]">
              <span className="block text-5xl md:text-6xl" style={HEAVY}>What it</span>
              <span className="mt-1 block text-5xl md:text-6xl" style={SERIF}>produced</span>
            </h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {results.map((result) => (
                <li
                  key={result.number}
                  className={
                    resultsDark
                      ? "rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7"
                      : "relative overflow-hidden rounded-2xl border border-black/10 bg-white/60 p-6 md:p-7"
                  }
                >
                  {!resultsDark && <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: INK }} aria-hidden="true" />}
                  <span className="text-4xl leading-none" style={{ ...HEAVY, color: resultsDark ? LIME : INK }}>{result.number}</span>
                  <h3 className="mt-4 text-2xl leading-tight" style={HEAVY}>{result.title}</h3>
                  <p className={`mt-3 text-base leading-relaxed ${resultsDark ? "text-white/75" : ""}`} style={resultsDark ? undefined : { color: "#333" }}>
                    {result.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="section-padding-sm text-center" style={section(ctaDark)}>
          <div className="container mx-auto flex max-w-3xl flex-col items-center px-4 md:px-6">
            {ctaPreamble && (
              <p className={`mb-6 text-base leading-relaxed ${ctaDark ? `text-white/75 ${linksOnInk}` : linksOnCream}`} style={ctaDark ? undefined : { color: "#333" }}>
                {ctaPreamble}
              </p>
            )}
            <h2 className="text-4xl leading-tight md:text-5xl" style={SERIF}>{ctaTitle}</h2>
            {ctaHref ? (
              <Link to={ctaHref} className={ctaClass} style={ctaStyle}>
                {ctaLabel}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ) : (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={ctaClass} style={ctaStyle}>
                {ctaLabel}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            )}
            <p className={`mt-3 text-sm italic ${ctaDark ? "text-white/60" : ""}`} style={ctaDark ? undefined : { color: "#555" }}>{ctaSubtext}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GrowthCaseStudyPage;
