import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

// Wael, 11 Dec 2026: never any emoji on the website. Icons come from the design (lucide, lime on ink).
const ROOT = join(__dirname, "..", "src");
const EMOJI = /\p{Extended_Pictographic}/u;
// Typographic symbols that render as plain text: copyright marks and arrows. ▶ only with the text selector (\uFE0E).
const ALLOWED = /[©®™\u2190-\u21FF]|▶(\uFE0E|\\uFE0E)/gu;

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(tsx?|json|md)$/.test(name) ? [path] : [];
  });

describe("no emoji in the site source", () => {
  it("finds no emoji outside code comments", () => {
    const hits: string[] = [];
    for (const file of files(ROOT)) {
      readFileSync(file, "utf8")
        .split("\n")
        .forEach((line, i) => {
          const code = line.replace(/^\s*(\*|\/\/|\/\*).*$/, "").replace(ALLOWED, "");
          if (EMOJI.test(code)) hits.push(`${relative(ROOT, file)}:${i + 1}: ${line.trim().slice(0, 80)}`);
        });
    }
    expect(hits).toEqual([]);
  });
});
