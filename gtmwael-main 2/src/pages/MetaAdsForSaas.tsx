import { Play } from "lucide-react";
import BlogPostLayout from "@/components/blog/BlogPostLayout";
import { SectionLabel } from "@/components/blog/blocks";
import ResponsiveImage from "@/components/ResponsiveImage";
import { metaAdsForSaasPost } from "@/content/blog/guides/meta-ads-for-saas";
import adCreative1 from "@/assets/ad-creative-1.jpg";
import adCreative2 from "@/assets/ad-creative-2.jpg";
import adCreative3 from "@/assets/ad-creative-3.jpg";
import adCreative4 from "@/assets/ad-creative-4.jpg";

const videos = [
  { id: "775cuQpyzd8", title: "One Great Book startup ad", format: "Cold traffic hook" },
  { id: "HnxBXKyFiQI", title: "UGC script teardown", format: "Problem-led creative" },
  { id: "PGUHcI72MdU", title: "Creative rotation 101", format: "Anti-fatigue system" },
];

const creatives = [
  { src: adCreative1, alt: "Feed ad creative, square format" },
  { src: adCreative2, alt: "Concept creative, product showcase" },
  { src: adCreative3, alt: "Split comparison creative" },
  { src: adCreative4, alt: "Story ad creative, vertical format" },
];

const references = [
  {
    title: "Structured authority book",
    src: "/meta-ads-references/one-great-book-structured-authority.webp",
    alt: "One Great Book static ad showing a structured authority book concept",
  },
  {
    title: "Built from real expertise",
    src: "/meta-ads-references/one-great-book-expertise.webp",
    alt: "One Great Book static ad showing a founder writing from real expertise",
  },
  {
    title: "Manual notes vs outline",
    src: "/meta-ads-references/one-great-book-manual-vs-outline.webp",
    alt: "One Great Book static ad comparing manual notes with a clear outline",
  },
  {
    title: "Build your preview",
    src: "/meta-ads-references/one-great-book-preview-toggle.webp",
    alt: "One Great Book static ad showing off versus on preview positioning",
  },
];

const CARD = "overflow-hidden rounded-lg border border-border-light";
const CAPTION = "m-0 px-3 py-2.5 text-[14px] leading-snug text-heading-light";

const CreativeExamples = () => (
  <section id="creative-examples" className="mt-16 max-w-[900px] scroll-mt-20">
    <SectionLabel>Creative examples</SectionLabel>
    <h2 className="mb-5 mt-0 font-serif text-[28px] font-medium leading-[1.15] text-heading-light md:text-[34px]">
      Three videos and eight static ads that open with the problem
    </h2>
    <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {videos.map((video) => (
        <a
          key={video.id}
          href={`https://youtube.com/shorts/${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${video.title} on YouTube`}
          className={`group block ${CARD}`}
        >
          <span className="relative block aspect-[4/3] overflow-hidden">
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={`${video.title}, Meta Ads creative example`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </span>
          </span>
          <p className={CAPTION}>
            {video.title}
            <small className="block text-[13px] text-body-light">{video.format}</small>
          </p>
        </a>
      ))}
    </div>
    <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
      {creatives.map((creative) => (
        <div key={creative.alt} className={`aspect-[4/5] ${CARD}`}>
          <ResponsiveImage
            src={creative.src}
            alt={creative.alt}
            className="h-full w-full object-cover object-top"
            sizes="(min-width: 768px) 210px, 50vw"
          />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {references.map((reference) => (
        <div key={reference.src} className={CARD}>
          <img src={reference.src} alt={reference.alt} loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover" />
          <p className={CAPTION}>{reference.title}</p>
        </div>
      ))}
    </div>
  </section>
);

const post = {
  ...metaAdsForSaasPost,
  toc: metaAdsForSaasPost.toc.flatMap((item) =>
    item.id === "not-for-you" ? [item, { label: "Creative examples", id: "creative-examples" }] : [item],
  ),
};

export default function MetaAdsForSaas() {
  return (
    <BlogPostLayout post={post}>
      <CreativeExamples />
    </BlogPostLayout>
  );
}
