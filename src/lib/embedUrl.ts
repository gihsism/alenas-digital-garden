export const DEFAULT_STREAMLIT_URL = "https://gihsism-ifrs18tool-app-lcitfr.streamlit.app";

function isAllowedStreamlitHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === "share.streamlit.io" || lower.endsWith(".streamlit.app");
}

export function buildStreamlitEmbedUrl(rawUrl?: string, currentOrigin?: string): string {
  const candidate = (rawUrl || "").trim() || DEFAULT_STREAMLIT_URL;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    parsed = new URL(DEFAULT_STREAMLIT_URL);
  }

  // Enforce HTTPS, allowed Streamlit hostnames (matching vercel.json CSP frame-src),
  // and strictly cross-origin so sandbox="allow-scripts allow-same-origin" can never
  // execute in the parent origin.
  const originToCompare =
    currentOrigin ?? (typeof window !== "undefined" ? window.location.origin : "");
  if (
    parsed.protocol !== "https:" ||
    !isAllowedStreamlitHost(parsed.hostname) ||
    (originToCompare && parsed.origin === originToCompare)
  ) {
    parsed = new URL(DEFAULT_STREAMLIT_URL);
  }

  // Preserve any configured pathname (e.g., sub-path deployments) while setting embed params.
  const normalizedPath = parsed.pathname.endsWith("/") ? parsed.pathname : `${parsed.pathname}/`;
  const embedUrl = new URL(normalizedPath, parsed.origin);
  embedUrl.searchParams.set("embed", "true");
  embedUrl.searchParams.set("embed_options", "light_theme,show_padding");
  return embedUrl.toString();
}
