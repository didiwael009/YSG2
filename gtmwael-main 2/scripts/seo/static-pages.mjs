// Pages served as plain HTML files from public/ (no React route).
// The build does not render them; they are only added to the sitemap.
export const staticSitemapPages = [
  {
    path: "/tools/channel-finder",
    changefreq: "monthly",
    priority: 0.7,
    dateModified: "2026-12-17",
  },
];
