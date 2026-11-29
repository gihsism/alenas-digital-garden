/// <reference types="node" />
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppProviders, AppRoutes } from "@/App";
import { getRouteSeo, SITE_URL } from "@/lib/seo";
import { render as renderServer } from "@/entry-server";

const ROOT = path.resolve(__dirname, "../..");

describe("SEO, indexing, and AI-agent discoverability", () => {
  describe("index.html metadata and JSON-LD structured data", () => {
    const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const doc = new DOMParser().parseFromString(indexHtml, "text/html");

    it("includes canonical URL, robots directives, OG, and valid Twitter meta tags", () => {
      expect(doc.title).toContain("Alena Nikolskaia");
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(`${SITE_URL}/`);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute("content")).toContain("index, follow");
      expect(doc.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(
        `${SITE_URL}/og-image.png`,
      );
      expect(doc.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe(
        `${SITE_URL}/og-image.png`,
      );
      expect(doc.querySelector('meta[name="twitter:domain"]')?.getAttribute("content")).toBe(
        "alenanikolskaia.com",
      );
      expect(doc.querySelector('meta[property^="twitter:"]')).toBeNull();
    });

    it("links sitemap, webmanifest, and AI-agent llms.txt discovery files", () => {
      expect(doc.querySelector('link[rel="sitemap"]')?.getAttribute("href")).toBe("/sitemap.xml");
      expect(doc.querySelector('link[rel="manifest"]')?.getAttribute("href")).toBe(
        "/site.webmanifest",
      );
      expect(
        doc.querySelector('link[rel="alternate"][href="/llms.txt"]')?.getAttribute("type"),
      ).toBe("text/plain");
      expect(
        doc.querySelector('link[rel="alternate"][href="/llms-full.txt"]')?.getAttribute("type"),
      ).toBe("text/markdown");
    });

    it("embeds valid Schema.org JSON-LD graph with WebSite, ProfilePage, Person, and Projects", () => {
      const ldEl = doc.querySelector('script[type="application/ld+json"]');
      expect(ldEl).not.toBeNull();
      const parsed = JSON.parse(ldEl!.textContent || "{}");
      expect(parsed["@context"]).toBe("https://schema.org");
      expect(Array.isArray(parsed["@graph"])).toBe(true);

      const types = parsed["@graph"].map((node: { "@type": string }) => node["@type"]);
      expect(types).toContain("WebSite");
      expect(types).toContain("ProfilePage");
      expect(types).toContain("Person");
      expect(types).toContain("ItemList");

      const person = parsed["@graph"].find(
        (node: { "@type": string }) => node["@type"] === "Person",
      );
      expect(person.name).toBe("Alena Nikolskaia");
      expect(person.worksFor.name).toBe("KPMG Switzerland");
      expect(person.sameAs).toContain("https://www.linkedin.com/in/alena-n-80966153/");
      expect(person.sameAs).toContain("https://github.com/gihsism");
    });
  });

  describe("Crawler & AI-agent static discovery assets", () => {
    it("publishes robots.txt allowing search engines and AI agents with Sitemap pointer", () => {
      const robots = fs.readFileSync(path.join(ROOT, "public/robots.txt"), "utf8");
      expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
      expect(robots).toContain("User-agent: OAI-SearchBot");
      expect(robots).toContain("User-agent: ClaudeBot");
      expect(robots).toContain("User-agent: PerplexityBot");
      expect(robots).toContain("User-agent: *");
      expect(robots).not.toMatch(/Disallow:\s*\//);
    });

    it("publishes valid sitemap.xml containing canonical URLs without duplicate alias", () => {
      const sitemap = fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
      expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
      expect(sitemap).toContain(`<loc>${SITE_URL}/IFRS18analysis</loc>`);
      expect(sitemap).toContain(`<loc>${SITE_URL}/disclosurechecklistIFRS</loc>`);
      expect(sitemap).not.toContain("/IFRSdisclosurechecklist");
    });

    it("publishes llms.txt and llms-full.txt with structured facts and links", () => {
      const llms = fs.readFileSync(path.join(ROOT, "public/llms.txt"), "utf8");
      const llmsFull = fs.readFileSync(path.join(ROOT, "public/llms-full.txt"), "utf8");

      expect(llms).toMatch(/^# Alena Nikolskaia/m);
      expect(llms).toContain(`${SITE_URL}/llms-full.txt`);
      expect(llms).toContain("KPMG Switzerland");
      expect(llms).toContain("IFRS 18 Conversion Tool");

      expect(llmsFull).toContain("Hitachi Energy");
      expect(llmsFull).toContain("ETH Zurich");
      expect(llmsFull).toContain("non-commercial");
      expect(llmsFull).toContain("https://github.com/gihsism/ifrs18tool");
    });

    it("publishes og-image.png and valid site.webmanifest", () => {
      const ogStats = fs.statSync(path.join(ROOT, "public/og-image.png"));
      expect(ogStats.size).toBeGreaterThan(5000);
      const manifest = JSON.parse(
        fs.readFileSync(path.join(ROOT, "public/site.webmanifest"), "utf8"),
      );
      expect(manifest.name).toBe("Alena Nikolskaia");
      expect(manifest.start_url).toBe("/");
    });
  });

  describe("Semantic HTML, heading hierarchy, and accessible links", () => {
    it("renders single h1, unbroken heading hierarchy, and accessible names on all links", () => {
      const { container } = render(
        <AppProviders>
          <MemoryRouter initialEntries={["/"]}>
            <AppRoutes />
          </MemoryRouter>
        </AppProviders>,
      );

      expect(container.querySelectorAll("h1")).toHaveLength(1);
      expect(container.querySelector("header")).not.toBeNull();
      expect(container.querySelector("main")).not.toBeNull();
      expect(container.querySelector('nav[aria-label="Primary navigation"]')).not.toBeNull();

      // Verify heading levels never skip (e.g. h2 -> h4)
      const headings = Array.from(container.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((el) =>
        Number(el.tagName[1]),
      );
      for (let i = 1; i < headings.length; i++) {
        expect(headings[i] - headings[i - 1]).toBeLessThanOrEqual(1);
      }

      // Every anchor must have either visible text or an aria-label
      const anchors = Array.from(container.querySelectorAll("a"));
      expect(anchors.length).toBeGreaterThan(10);
      for (const a of anchors) {
        const accessibleName = (a.textContent || "").trim() || (a.getAttribute("aria-label") || "").trim();
        expect(accessibleName.length).toBeGreaterThan(0);
      }
    });

    it("configures canonical consolidation for duplicate route and noindex for 404", () => {
      const aliasSeo = getRouteSeo("/IFRSdisclosurechecklist");
      expect(aliasSeo.canonical).toBe(`${SITE_URL}/disclosurechecklistIFRS`);
      expect(aliasSeo.robots).toBe("noindex, follow");

      const notFoundSeo = getRouteSeo("/does-not-exist");
      expect(notFoundSeo.robots).toBe("noindex, nofollow");
    });

    it("prerenders complete semantic HTML for non-JS crawlers and AI agents", () => {
      const homeHtml = renderServer("/");
      expect(homeHtml).toContain("Alena Nikolskaia");
      expect(homeHtml).toContain("KPMG Switzerland");
      expect(homeHtml).toContain("Hitachi Energy");
      expect(homeHtml).toContain("IFRS 18 Conversion Tool");
      expect(homeHtml).toContain("ETH Zurich");

      const ifrsHtml = renderServer("/IFRS18analysis");
      expect(ifrsHtml).toContain("IFRS 18 Conversion Tool");
    });
  });
});
