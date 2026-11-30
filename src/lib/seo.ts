export const SITE_URL = "https://alenanikolskaia.com";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: "profile" | "website";
  noscriptSummary?: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  "/": {
    title: "Alena Nikolskaia | Finance Advisor & AI Product Builder",
    description:
      "Alena Nikolskaia — Finance Advisor, AI Product Builder & Senior Manager in Accounting Advisory Services at KPMG Switzerland in Zurich. IFRS, US GAAP, AI in accounting, and product building.",
    canonical: `${SITE_URL}/`,
    robots: DEFAULT_ROBOTS,
    ogType: "profile",
  },
  "/IFRS18analysis": {
    title: "IFRS 18 Conversion Tool | Alena Nikolskaia",
    description:
      "AI tool built by Alena Nikolskaia to analyse financial statements for IFRS 18 impact: P&L, balance sheet, and cash flow presentation, aggregation analysis, MPM disclosures, and transition reconciliation.",
    canonical: `${SITE_URL}/IFRS18analysis`,
    robots: DEFAULT_ROBOTS,
    ogType: "website",
    noscriptSummary:
      "IFRS 18 Conversion Tool by Alena Nikolskaia — analyses financial statements for IFRS 18 presentation impact, Management-defined Performance Measures (MPM) disclosures, aggregation analysis, and transition reconciliation. Open source at https://github.com/gihsism/ifrs18tool.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "IFRS 18 Conversion Tool",
      url: `${SITE_URL}/IFRS18analysis`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "AI tool to analyse financial statements for IFRS 18 impact, including compliant P&L, balance sheet, and cash flow presentation, aggregation analysis, MPM disclosures, and transition reconciliation.",
      codeRepository: "https://github.com/gihsism/ifrs18tool",
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Alena Nikolskaia",
        url: `${SITE_URL}/`,
      },
    },
  },
  "/disclosurechecklistIFRS": {
    title: "IFRS Disclosure Checklist | Alena Nikolskaia",
    description:
      "AI-powered IFRS disclosure compliance analyser built by Alena Nikolskaia to streamline financial statement disclosure checklist reviews for reporting teams.",
    canonical: `${SITE_URL}/disclosurechecklistIFRS`,
    robots: DEFAULT_ROBOTS,
    ogType: "website",
    noscriptSummary:
      "IFRS Disclosure Checklist by Alena Nikolskaia — AI-powered IFRS disclosure compliance analyser for financial reporting teams. Open source at https://github.com/gihsism/disclosure-checklist.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "IFRS Disclosure Checklist",
      url: `${SITE_URL}/disclosurechecklistIFRS`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "AI-powered IFRS disclosure compliance analyser designed to streamline financial reporting checklist workflows.",
      codeRepository: "https://github.com/gihsism/disclosure-checklist",
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Alena Nikolskaia",
        url: `${SITE_URL}/`,
      },
    },
  },
  "/IFRSdisclosurechecklist": {
    title: "IFRS Disclosure Checklist | Alena Nikolskaia",
    description:
      "AI-powered IFRS disclosure compliance analyser built by Alena Nikolskaia to streamline financial statement disclosure checklist reviews for reporting teams.",
    canonical: `${SITE_URL}/disclosurechecklistIFRS`,
    robots: "noindex, follow",
    ogType: "website",
    noscriptSummary:
      "Canonical page for the IFRS Disclosure Checklist is https://alenanikolskaia.com/disclosurechecklistIFRS.",
  },
};

export const NOT_FOUND_SEO: RouteSeoConfig = {
  title: "Page Not Found | Alena Nikolskaia",
  description: "The requested page could not be found on alenanikolskaia.com.",
  canonical: `${SITE_URL}/`,
  robots: "noindex, nofollow",
  ogType: "website",
};

export function getRouteSeo(pathname: string): RouteSeoConfig {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return ROUTE_SEO[normalized] ?? NOT_FOUND_SEO;
}
