export const DEFAULT_STREAMLIT_URL = "https://gihsism-ifrs18tool-app-lcitfr.streamlit.app";

export function buildStreamlitEmbedUrl(rawUrl?: string, currentOrigin?: string): string {
  const candidate = (rawUrl || "").trim() || DEFAULT_STREAMLIT_URL;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    parsed = new URL(DEFAULT_STREAMLIT_URL);
  }

  // Enforce HTTPS and ensure the embedded URL is strictly cross-origin so
  // sandbox="allow-scripts allow-same-origin" can never execute in the parent origin.
  const originToCompare =
    currentOrigin ?? (typeof window !== "undefined" ? window.location.origin : "");
  if (parsed.protocol !== "https:" || (originToCompare && parsed.origin === originToCompare)) {
    parsed = new URL(DEFAULT_STREAMLIT_URL);
  }

  const embedUrl = new URL("/", parsed.origin);
  embedUrl.searchParams.set("embed", "true");
  embedUrl.searchParams.set("embed_options", "light_theme,show_padding");
  return embedUrl.toString();
}
