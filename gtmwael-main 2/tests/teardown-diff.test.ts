import { describe, expect, it } from "vitest";
import { computeDiff, type PageText } from "../scripts/cro-teardown/diff";

const page = (p: Partial<PageText>): PageText => ({
  title: "", metaDescription: "", h1: [], h2: [], h3: [], ctas: [], navLinks: [], bodyText: "", ...p,
});

describe("teardown diff", () => {
  it("does not report a button as removed when it moved or changed case", () => {
    const d = computeDiff(
      page({ elements: [{ text: "Contact Sales", type: "hero_cta" }, { text: "Watch the demo", type: "body_cta" }] }),
      page({ elements: [{ text: "Contact sales →", type: "nav_link" }, { text: "Start free trial", type: "hero_cta" }] }),
      "2023-01", "current",
    );
    expect(d.ctaRemoved).toEqual(["Watch the demo"]);
    expect(d.ctaAdded).toEqual(["Start free trial"]);
    expect(d.navAdded).toEqual([]);
  });
});
