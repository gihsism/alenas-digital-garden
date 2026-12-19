/// <reference types="node" />
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { buildStreamlitEmbedUrl, DEFAULT_STREAMLIT_URL } from "@/lib/embedUrl";
import IFRS18Analysis from "@/pages/IFRS18Analysis";
import IFRSdisclosurechecklist from "@/pages/IFRSdisclosurechecklist";
import { ChartStyle } from "@/components/ui/chart";

const ROOT = path.resolve(import.meta.dirname, "../..");

describe("Security hardening verification", () => {
  describe("HTTP security headers (vercel.json)", () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
    const globalRule = vercelConfig.headers?.find((h: { source: string }) => h.source === "/(.*)");
    const headerMap = new Map<string, string>(
      (globalRule?.headers ?? []).map((h: { key: string; value: string }) => [h.key, h.value]),
    );

    it("sets Content-Security-Policy with script-src 'self' and allowlisted embed origins", () => {
      const csp = headerMap.get("Content-Security-Policy");
      expect(csp).toBeDefined();
      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("script-src 'self'");
      expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);
      expect(csp).not.toMatch(/script-src[^;]*unsafe-eval/);
      expect(csp).toContain("https://*.streamlit.app");
      expect(csp).toContain("https://share.streamlit.io");
      expect(csp).toContain("https://disclosure-checklist.vercel.app");
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
    });

    it("sets HSTS, clickjacking, MIME sniffing, referrer, permissions, and COOP headers", () => {
      const hsts = headerMap.get("Strict-Transport-Security");
      expect(hsts).toBe("max-age=31536000");
      expect(headerMap.get("X-Content-Type-Options")).toBe("nosniff");
      expect(headerMap.get("X-Frame-Options")).toBe("DENY");
      expect(headerMap.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
      expect(headerMap.get("Permissions-Policy")).toContain("camera=()");
      expect(headerMap.get("Permissions-Policy")).toContain("microphone=()");
      expect(headerMap.get("Cross-Origin-Opener-Policy")).toBe("same-origin");
    });
  });

  describe("Iframe URL validation and sandboxing", () => {
    it("falls back to default HTTPS Streamlit URL on disallowed, http:, invalid, or same-origin URLs", () => {
      const expectedDefault = `${DEFAULT_STREAMLIT_URL}/?embed=true&embed_options=light_theme%2Cshow_padding`;
      const jsScheme = "javascript";

      expect(buildStreamlitEmbedUrl(`${jsScheme}:alert(1)`, "https://www.alenabuckley.com")).toBe(
        expectedDefault,
      );
      expect(buildStreamlitEmbedUrl("http://other.streamlit.app", "https://www.alenabuckley.com")).toBe(
        expectedDefault,
      );
      expect(buildStreamlitEmbedUrl("https://evil.example.com", "https://www.alenabuckley.com")).toBe(
        expectedDefault,
      );
      expect(buildStreamlitEmbedUrl("not-a-valid-url", "https://www.alenabuckley.com")).toBe(
        expectedDefault,
      );
      expect(
        buildStreamlitEmbedUrl(
          "https://gihsism-ifrs18tool-app-lcitfr.streamlit.app",
          "https://gihsism-ifrs18tool-app-lcitfr.streamlit.app",
        ),
      ).toBe(expectedDefault);
    });

    it("preserves pathname for valid custom Streamlit deployments", () => {
      expect(
        buildStreamlitEmbedUrl(
          "https://other-app.streamlit.app/v2/ifrs18",
          "https://www.alenabuckley.com",
        ),
      ).toBe(
        "https://other-app.streamlit.app/v2/ifrs18/?embed=true&embed_options=light_theme%2Cshow_padding",
      );
    });

    it("sandboxes IFRS18Analysis iframe and avoids clipboard-read", () => {
      const { container } = render(<IFRS18Analysis />);
      const iframe = container.querySelector("iframe");
      expect(iframe).not.toBeNull();
      expect(iframe?.getAttribute("sandbox")).toContain("allow-scripts");
      expect(iframe?.getAttribute("sandbox")).toContain("allow-modals");
      expect(iframe?.getAttribute("sandbox")).not.toContain("allow-top-navigation");
      expect(iframe?.getAttribute("allow")).not.toContain("clipboard-read");
      expect(iframe?.getAttribute("referrerpolicy")).toBe("no-referrer");
    });

    it("sandboxes IFRSdisclosurechecklist iframe and avoids clipboard-read", () => {
      const { container } = render(<IFRSdisclosurechecklist />);
      const iframe = container.querySelector("iframe");
      expect(iframe).not.toBeNull();
      expect(iframe?.getAttribute("sandbox")).toContain("allow-scripts");
      expect(iframe?.getAttribute("sandbox")).toContain("allow-modals");
      expect(iframe?.getAttribute("sandbox")).not.toContain("allow-top-navigation");
      expect(iframe?.getAttribute("allow")).not.toContain("clipboard-read");
      expect(iframe?.getAttribute("referrerpolicy")).toBe("no-referrer");
    });
  });

  describe("ChartStyle CSS injection prevention", () => {
    it("renders valid CSS variables including shadcn hsl(var(--chart-1)) syntax", () => {
      const { container } = render(
        <ChartStyle
          id="chart-revenue"
          config={{
            revenue: { color: "#1a2b3c" },
            margin: { color: "hsl(var(--chart-1))" },
            alpha: { color: "rgb(var(--accent) / 0.5)" },
          }}
        />,
      );
      const style = container.querySelector("style");
      expect(style).not.toBeNull();
      expect(style?.textContent).toContain('[data-chart="chart-revenue"]');
      expect(style?.textContent).toContain("--color-revenue: #1a2b3c;");
      expect(style?.textContent).toContain("--color-margin: hsl(var(--chart-1));");
      expect(style?.textContent).toContain("--color-alpha: rgb(var(--accent) / 0.5);");
    });

    it("rejects CSS breakout / XSS payloads in id, key, and color", () => {
      const { container: badId } = render(
        <ChartStyle
          id={'x"]{} </style><script>alert(1)</script>'}
          config={{ revenue: { color: "#111" } }}
        />,
      );
      expect(badId.querySelector("style")).toBeNull();

      const { container: badValues } = render(
        <ChartStyle
          id="chart-safe"
          config={{
            "ok-key": { color: "red; } body { background: url(https://evil.example/x) }" },
            "bad-fn": { color: "hsl(url(https://evil.example/x))" },
            "bad;key": { color: "#ffffff" },
          }}
        />,
      );
      expect(badValues.querySelector("style")).toBeNull();
    });
  });

  describe("Static schedule page hardening (gaz26_schedule.html / .js)", () => {
    const scheduleHtml = fs.readFileSync(path.join(ROOT, "public/gaz26_schedule.html"), "utf8");
    const scheduleJs = fs.readFileSync(path.join(ROOT, "public/gaz26_schedule.js"), "utf8");

    it("contains no inline scripts or inline event handlers and preserves #searchBox focus styles", () => {
      const doc = new DOMParser().parseFromString(scheduleHtml, "text/html");
      const scripts = Array.from(doc.querySelectorAll("script"));
      expect(scripts).toHaveLength(1);
      expect(scripts[0].getAttribute("src")).toBe("/gaz26_schedule.js");
      expect(scripts[0].textContent?.trim()).toBe("");
      expect(scheduleHtml).not.toMatch(/\son(?:click|change|input|focus|blur|load|error)\s*=/i);

      const searchBox = doc.getElementById("searchBox");
      expect(searchBox).not.toBeNull();
      expect(searchBox?.getAttribute("style")).toBeNull();
    });

    it("adds rel='noopener noreferrer' to every target='_blank' anchor", () => {
      const targetBlankTags = scheduleHtml.match(/<a\b[^>]*target="_blank"[^>]*>/gi) ?? [];
      expect(targetBlankTags.length).toBeGreaterThan(0);
      for (const tag of targetBlankTags) {
        expect(tag).toMatch(/rel="noopener noreferrer"/i);
      }
    });

    it("passes noopener,noreferrer to window.open and strips CR/LF in ICS export", () => {
      expect(scheduleJs).toContain('"noopener,noreferrer"');
      expect(scheduleJs).toMatch(/replace\(\/\[\\r\\n/);
    });
  });
});
