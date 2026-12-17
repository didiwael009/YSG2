import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildSitemap } from "../scripts/seo/build-sitemap.mjs";
import { staticSitemapPages } from "../scripts/seo/static-pages.mjs";

const html = readFileSync(path.join(__dirname, "../public/tools/channel-finder/index.html"), "utf8");

describe("channel finder tool page", () => {
  it("is listed in the sitemap", () => {
    const xml = buildSitemap({ seoRoutes: staticSitemapPages, siteUrl: "https://www.yoursaasgrowth.com", lastmod: "2026-12-17" });
    expect(xml).toContain("<loc>https://www.yoursaasgrowth.com/tools/channel-finder</loc>");
  });

  it("has its own canonical, description and index robots tag", () => {
    expect(html).toContain('<link rel="canonical" href="https://www.yoursaasgrowth.com/tools/channel-finder">');
    expect(html).toMatch(/<meta name="description" content="[^"]{80,160}">/);
    expect(html).toContain('<meta name="robots" content="index, follow">');
  });

  it("sends the call button to the booking page", () => {
    expect(html).toContain('href="/book"');
  });
});
