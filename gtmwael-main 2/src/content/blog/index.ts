import type { BlogPost } from "./types";
import { saasTrafficButNoSignups } from "./articles/saas-traffic-but-no-signups";
import { aiConversionRateOptimizationSaas } from "./articles/ai-conversion-rate-optimization-saas";
import { landingPageOptimizationBestPractices2026 } from "./articles/landing-page-optimization-best-practices-2026";
import { saasProductVideo } from "./articles/saas-product-video";
import { saasHomepageStudy } from "./articles/saas-homepage-study";
import { claudeConnectorCustomerAcquisition } from "./articles/claude-connector-customer-acquisition";
import { aiNewsOpus55WorseAndCostlier } from "./articles/opus-5-5-worse-and-costlier";
import { aiNewsClaudeCodeEmailUserAgent } from "./articles/claude-code-email-user-agent";
import { aiNewsFreeOpenSourceSaasClone } from "./articles/free-open-source-saas-clone-no-users";
import { aiNewsAiWrittenReadmes } from "./articles/ai-written-readmes";
import { aiNewsGpt6CyberLinuxKernelFlaws } from "./articles/gpt-6-cyber-linux-kernel-flaws";
import { aiVideoScriptSkillsBenchmark } from "./articles/ai-video-script-skills-benchmark";
import { aiAnimationStylesBenchmark } from "./articles/ai-animation-styles-benchmark";
import { aiBlogWritingSkillsBenchmark } from "./articles/ai-blog-writing-skills-benchmark";
import { remotionClaudeCode } from "./articles/remotion-claude-code";
import { goodColdEmailOpenRate } from "./articles/good-cold-email-open-rate";
import { b2bSaasLeadGenerationStrategies } from "./articles/b2b-saas-lead-generation-strategies";
import { saasDemandGeneration } from "./articles/saas-demand-generation";
import { saasGoToMarketStrategy } from "./articles/saas-go-to-market-strategy";
import { saasConversionRateBenchmarks } from "./articles/saas-conversion-rate-benchmarks";
import { saasLandingPageExamples } from "./articles/saas-landing-page-examples";
import { saasPricingPageExamples } from "./articles/saas-pricing-page-examples";
import { aiSdr } from "./articles/ai-sdr";
import { aiForFacebookAds } from "./articles/ai-for-facebook-ads";
import { aiSearchOptimization } from "./articles/ai-search-optimization";

export type { BlogBlock, BlogFaq, BlogPost, InternalLink, RelatedPost } from "./types";

export const blogPosts: BlogPost[] = [
  saasTrafficButNoSignups,
  aiConversionRateOptimizationSaas,
  landingPageOptimizationBestPractices2026,
  saasProductVideo,
  saasHomepageStudy,
  claudeConnectorCustomerAcquisition,
  aiNewsOpus55WorseAndCostlier,
  aiNewsClaudeCodeEmailUserAgent,
  aiNewsFreeOpenSourceSaasClone,
  aiNewsAiWrittenReadmes,
  aiNewsGpt6CyberLinuxKernelFlaws,
  aiVideoScriptSkillsBenchmark,
  aiAnimationStylesBenchmark,
  aiBlogWritingSkillsBenchmark,
  remotionClaudeCode,
  goodColdEmailOpenRate,
  b2bSaasLeadGenerationStrategies,
  saasDemandGeneration,
  saasGoToMarketStrategy,
  saasConversionRateBenchmarks,
  saasLandingPageExamples,
  saasPricingPageExamples,
  aiSdr,
  aiForFacebookAds,
  aiSearchOptimization,
];

export const getBlogPostBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);

export const getBlogPostByPath = (path: string) =>
  blogPosts.find((post) => post.path === path);

export const getRelatedPosts = (post: BlogPost) => post.relatedPosts;
