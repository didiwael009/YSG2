import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import type { CroTeardownPost } from "@/lib/cro-teardown";
import { BOOKING_URL } from "@/lib/constants";
import TeardownHero from "./TeardownHero";
import SummaryCards from "./SummaryCards";
import ScreenshotTimeline from "./ScreenshotTimeline";
import ScreenshotAnalysisBlock from "./ScreenshotAnalysisBlock";
import MessagingEvolution from "./MessagingEvolution";
import CtaEvolutionTable from "./CtaEvolutionTable";
import BusinessContextBlock from "./BusinessContextBlock";
import LessonCards from "./LessonCards";
import TeardownCTA from "./TeardownCTA";
import ArticleBody from "./ArticleBody";
import QuickAnswerBlock from "./QuickAnswerBlock";
import { TEARDOWN_CARD_META } from "./teardownMeta";
import { croTeardownPosts } from "@/content/cro-teardown";

const TeardownLayout = ({ post }: { post: CroTeardownPost }) => {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const page = document.documentElement;
        const max = page.scrollHeight - page.clientHeight;
        const progress = max > 0 ? (page.scrollTop / max) * 100 : 0;
        if (progressRef.current) progressRef.current.style.width = `${progress}%`;
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#070711] text-white">
      <div
        ref={progressRef}
        className="fixed left-0 top-0 z-[60] h-[3px] w-0 bg-gradient-to-r from-primary to-[#ff9b6d]"
      />
      <Navigation />
      <main>
        <article>
          <TeardownHero post={post} />

          <div className="rounded-t-[32px] bg-white py-12 text-[#11111f] shadow-[0_-36px_90px_rgba(0,0,0,0.25)] md:py-14">
            <div className="container mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[210px_minmax(0,880px)_210px] lg:items-start">

              {/* Left sidebar — TOC */}
              <aside className="hidden lg:block">
                <nav
                  aria-label="Article contents"
                  className="sticky top-24 rounded-[20px] border border-[#11111f]/10 bg-[#fbfbfe] p-5"
                >
                  <div className="mb-3 text-[11px] font-black uppercase tracking-[0.08em] text-[#777287]">
                    In this teardown
                  </div>
                  <ul className="m-0 list-none p-0">
                    {post.toc.map((item) => (
                      <li key={item.id} className="border-t border-[#11111f]/10">
                        <a
                          href={`#${item.id}`}
                          className="block py-2.5 text-[13px] font-semibold text-[#554f63] transition-colors hover:text-primary"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>

              {/* Main content */}
              <div className="min-w-0 space-y-16">

                {/* 0. Quick answer — featured-snippet TL;DR (mirrors JSON-LD FAQ) */}
                {post.quickAnswer && <QuickAnswerBlock post={post} />}

                {/* 1. Summary cards — prefer marketing signal cards when available */}
                <section id="summary" className="scroll-mt-28">
                  <SummaryCards cards={post.marketingSummaryCards ?? post.summaryCards} />
                </section>

                {/* 2. Visual timeline */}
                <ScreenshotTimeline snapshots={post.snapshots} companyName={post.companyName} />

                {/* 3. Screenshot analysis */}
                <section id="analysis" className="scroll-mt-28 space-y-12">
                  <div>
                    <span className="mb-3 inline-block text-[11px] font-black uppercase tracking-[0.09em] text-primary">
                      Screenshot analysis
                    </span>
                    <h2 className="mb-2 font-display text-[31px] font-bold leading-[1.02] text-[#11101a] md:text-[38px]">
                      Biggest visible changes
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-[#5b5468]">
                      {(() => {
                        const n = post.analysisBlocks.length;
                        const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six"];
                        const count = words[n] ?? String(n);
                        return n === 1
                          ? "One moment that captures the arc of the evolution."
                          : `${count} moments that capture the arc of the evolution.`;
                      })()}
                    </p>
                  </div>
                  {post.analysisBlocks.map((block) => (
                    <ScreenshotAnalysisBlock key={block.id} block={block} />
                  ))}
                </section>

                {/* 4. Messaging evolution */}
                <MessagingEvolution
                  changes={post.messagingChanges}
                  fromLabel={post.fromLabel}
                  toLabel={post.toLabel}
                />

                {/* 5. CTA evolution */}
                <CtaEvolutionTable
                  ctaAdded={post.ctaAdded}
                  ctaRemoved={post.ctaRemoved}
                  h2Added={post.h2Added}
                  h2Removed={post.h2Removed}
                  mode="cta"
                />

                {/* 6. Section heading changes */}
                <CtaEvolutionTable
                  ctaAdded={post.ctaAdded}
                  ctaRemoved={post.ctaRemoved}
                  h2Added={post.h2Added}
                  h2Removed={post.h2Removed}
                  mode="headings"
                />

                {/* 7. Why it changed — business context (new articles) */}
                {post.businessContext && (
                  <BusinessContextBlock post={post} />
                )}

                {/* 8. Patterns worth borrowing */}
                <LessonCards lessons={post.lessonCards} companyName={post.companyName} />

                {/* Legacy article body — rendered only when businessContext is absent (old articles) */}
                {!post.businessContext && post.articleBody && (
                  <ArticleBody markdown={post.articleBody} />
                )}

                {/* Final CTA */}
                <TeardownCTA
                  title={post.cta.title}
                  body={post.cta.body}
                  button={post.cta.button}
                />

                {/* Author */}
                <section className="grid gap-5 rounded-[24px] border border-[#11111f]/10 bg-[#fbfbfe] p-6 md:grid-cols-[64px_1fr]">
                  <div className="h-16 w-16 rounded-full bg-[linear-gradient(135deg,#ff5b1f,#7c3cff)] shadow-[0_16px_36px_rgba(255,91,31,0.2)]" />
                  <div>
                    <strong className="text-lg text-[#11111f]">{post.author}</strong>
                    <p className="mb-0 mt-1 text-[15.5px] leading-[1.55] text-[#5b5466]">
                      {post.authorBio}
                    </p>
                  </div>
                </section>

                {/* Keep reading — dynamic teardown cross-links */}
                {post.internalLinkSuggestions && post.internalLinkSuggestions.length > 0 && (
                  <section>
                    <h3 className="mb-5 font-display text-[28px] font-bold text-[#11111f]">
                      Keep reading
                    </h3>
                    <div className="grid gap-4 md:grid-cols-3">
                      {post.internalLinkSuggestions
                        .map((path) => {
                          const normalized = path.replace(/\/$/, "");
                          const meta = TEARDOWN_CARD_META[normalized];
                          return meta ? { href: normalized, ...meta } : null;
                        })
                        .filter((e): e is NonNullable<typeof e> => e !== null)
                        .map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="min-h-[130px] rounded-[20px] border border-[#11111f]/10 bg-[#fbfbfe] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,7,17,0.09)]"
                          >
                            <small className="text-[11px] font-black uppercase tracking-[0.08em] text-primary">
                              {item.label}
                            </small>
                            <strong className="my-2 block leading-tight text-[#11111f]">
                              {item.title}
                            </strong>
                            <span className="text-sm text-[#6b6475]">{item.description}</span>
                          </Link>
                        ))}
                    </div>
                  </section>
                )}

                {/* Back-link to the dataset study (same box on every teardown) */}
                <Link
                  to="/blog/saas-homepage-study"
                  className="block rounded-[20px] border border-[#11111f]/10 bg-[#fbfbfe] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,7,17,0.09)]"
                >
                  <small className="text-[11px] font-black uppercase tracking-[0.08em] text-primary">
                    Original research
                  </small>
                  <strong className="my-2 block leading-tight text-[#11111f]">
                    See the dataset behind these teardowns
                  </strong>
                  <span className="text-sm text-[#6b6475]">
                    542 homepage captures across 54 SaaS companies, 2015 to 2026.
                  </span>
                </Link>

                {/* Every other teardown, so each one is linked from all the others */}
                <nav aria-label="All CRO teardowns">
                  <h3 className="mb-4 font-display text-[22px] font-bold text-[#11111f]">
                    All CRO teardowns
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {croTeardownPosts
                      .filter((other) => other.slug !== post.slug)
                      .map((other) => (
                        <li key={other.slug}>
                          <Link
                            to={`/cro-teardowns/${other.slug}`}
                            className="inline-block rounded-full border border-[#11111f]/10 bg-[#fbfbfe] px-3 py-1.5 text-sm text-[#3a3446] transition-colors hover:border-primary hover:text-primary"
                          >
                            {other.companyName}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </nav>
              </div>

              {/* Right sidebar — audit CTA */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 rounded-[20px] bg-[#11111f] p-5 text-white shadow-[0_24px_70px_rgba(7,7,17,0.22)]">
                  <strong className="mb-2 block text-[15px] leading-tight">
                    Need your page audited?
                  </strong>
                  <p className="mb-4 text-[13px] leading-[1.5] text-[#c5bfd3]">
                    I review the traffic source, message match, proof, CTA path, and mobile speed.
                  </p>
                  <Button variant="hero" size="sm" asChild>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Book audit
                    </a>
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default TeardownLayout;
