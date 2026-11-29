import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { buildStreamlitEmbedUrl } from "@/lib/embedUrl";

export default function IFRS18Analysis() {
  useEffect(() => {
    document.title = "IFRS 18 Analysis Tool";
  }, []);

  const src = buildStreamlitEmbedUrl(import.meta.env.VITE_IFRS18_STREAMLIT_URL);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" /> Back
          </a>
          <h1 className="text-lg font-semibold">IFRS 18 Conversion Tool</h1>
        </div>
      </header>

      {/* Cross-origin HTTPS iframe: allow-same-origin grants the embedded app its own origin (not the parent's) */}
      <iframe
        title="IFRS 18 Conversion Tool"
        src={src}
        className="flex-1 w-full border-0"
        allow="clipboard-write; fullscreen"
        sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
