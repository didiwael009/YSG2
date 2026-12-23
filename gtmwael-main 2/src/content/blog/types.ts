export type BlogFaq = {
  question: string;
  answer: string;
};

export type RelatedPost = {
  label: string;
  title: string;
  description: string;
  href: string;
};

export type InternalLink = {
  href: string;
  label: string;
};

export type BlogBlock =
  | {
      type: "intro";
      id: string;
      label: string;
      headline: string;
      paragraphs: string[];
    }
  | {
      type: "paragraphs";
      paragraphs: string[];
      lead?: boolean;
      dropcap?: boolean;
    }
  | {
      /** Bullet or numbered list inside the text column. */
      type: "list";
      items: string[];
      ordered?: boolean;
    }
  | {
      /** Boxed summary, e.g. "Key takeaways" under the opening image. */
      type: "callout";
      label: string;
      items: string[];
    }
  | {
      type: "quote";
      text: string;
    }
  | {
      type: "section";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
    }
  | {
      type: "split-note";
      items: {
        title: string;
        body: string;
        emphasis?: boolean;
      }[];
    }
  | {
      type: "visual-break";
      id?: string;
      label?: string;
      heading?: boolean;
      title: string;
      items: {
        title: string;
        bullets: string[];
      }[];
    }
  | {
      type: "inline-cta";
      title: string;
      body: string;
      button: string;
    }
  | {
      type: "numbered-list";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      items: {
        title: string;
        body: string;
      }[];
    }
  | {
      type: "dark-checklist";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      items: {
        title: string;
        body: string;
      }[];
    }
  | {
      type: "example";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      items: {
        title: string;
        body: string;
        emphasis?: boolean;
      }[];
    }
  | {
      type: "comparison-table";
      id: string;
      label: string;
      title: string;
      paragraph: string;
      rows: {
        element: string;
        google: string;
        meta: string;
      }[];
    }
  | {
      /** Horizontal bar chart for a measured series. `value` drives bar width; `display` is the printed label. */
      type: "data-chart";
      /** Without a title the chart sits inline in the surrounding section, with no heading of its own. */
      id?: string;
      label?: string;
      title?: string;
      paragraphs?: string[];
      caption: string;
      /** "wide" gives the row labels room for tool names instead of short years. */
      labelWidth?: "medium" | "wide";
      rows: {
        label: string;
        value: number;
        display: string;
        muted?: boolean;
      }[];
      footnote?: string;
    }
  | {
      /** One image (chart, screenshot) inside the text column, with a caption. */
      type: "figure";
      /** Image, or the poster frame when `video` is set. */
      src: string;
      /** Optional short MP4, played inline with controls, muted. */
      video?: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }
  | {
      /** Side-by-side before/after screenshots with per-image captions. */
      type: "image-compare";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      before: { src: string; alt: string; caption: string; quote?: string };
      after: { src: string; alt: string; caption: string; quote?: string };
      footnote?: string;
    }
  | {
      /** Generic N-column data table. `align` marks columns that should be right-aligned. Without a title it sits inside the surrounding section. */
      type: "data-table";
      id?: string;
      label?: string;
      title?: string;
      paragraphs?: string[];
      columns: string[];
      rows: string[][];
      align?: number[];
      footnote?: string;
    }
  | {
      type: "mid-cta";
      title: string;
      body: string;
      button: string;
    }
  | {
      type: "takeaway";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      subheading: string;
      checklist: string[];
    }
  | {
      /** Grid of short videos, each with its skill, a meta line and the full voice-over text. */
      type: "video-grid";
      id: string;
      label: string;
      title: string;
      paragraphs: string[];
      items: {
        id: string;
        title: string;
        meta: string;
        about: string;
        transcriptLabel: string;
        transcript: string[];
        src: string;
        poster: string;
      }[];
      closing?: string[];
    }
  | {
      /** Filterable grid of style test videos (family chips, saved picks, muted play-all). */
      type: "style-grid";
      id: string;
      label: string;
      title: string;
      paragraphs?: string[];
      families: { key: string; label: string }[];
      ui: {
        all: string;
        saved: string;
        playAll: string;
        stopAll: string;
        hint: string;
        empty: string;
        count: string;
        saveLabel: string;
        motion: string;
        time: string;
        flowImages: string;
        allCode: string;
        subtitles: string;
        unseen: string;
      };
      items: {
        id: string;
        n: string;
        families: string[];
        familyLabel: string;
        name: string;
        repo: string;
        url?: string;
        look: string;
        motion: string;
        flow: boolean;
        sound: string;
        subtitles: string;
        subtitlesOff?: boolean;
        time: string;
        flaws: string[];
        unseen?: boolean;
        src: string;
        poster: string;
      }[];
    }
  | {
      type: "news-item";
      id: string;
      rubrique: string;
      title: string;
      text: string[];
      image: string;
      imageAlt: string;
      limit: string;
      sourceLabel: string;
      sourceUrl: string;
      standalone?: boolean;
    };

export type BlogPost = {
  slug: string;
  path: string;
  category: string;
  breadcrumbTitle?: string;
  title: string;
  h1: string;
  metaTitle: string;
  description: string;
  schemaType?: "Article";
  schemaHeadline?: string;
  schemaDescription?: string;
  schemaDatePublished?: string;
  schemaDateModified?: string;
  schemaIncludeGlobal?: boolean;
  schemaBreadcrumbs?: { name: string; path: string }[] | false;
  schemaFaq?: BlogFaq[] | false;
  searchIntent: string;
  excerpt: string;
  author: string;
  authorBio: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  ogImage: string;
  featuredImage: string;
  featuredImageAlt: string;
  primaryKeyword?: string;
  secondaryKeywords: string[];
  toc: { label: string; id: string }[];
  blocks: BlogBlock[];
  faq?: BlogFaq[];
  source?: {
    label: string;
    url: string;
    body: string;
  };
  cta: {
    title: string;
    body: string;
    button: string;
  };
  internalLinks?: InternalLink[];
  relatedPosts?: RelatedPost[];
  pillarPage?: string;
  /** "teardown" renders the post in the CRO teardown look (dark hero, white body, side cards). */
  layout?: "teardown";
  /** Pins this guide as the lead story on /blog. */
  featured?: boolean;
  /** Home-card image; featuredImage and ogImage stay unchanged. */
  cardImage?: string;
};
