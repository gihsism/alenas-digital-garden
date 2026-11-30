import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootEl = document.getElementById("root")!;
const hasPrerenderedContent =
  rootEl.childNodes.length > 0 &&
  !(rootEl.childNodes.length === 1 && rootEl.firstChild?.nodeType === Node.COMMENT_NODE);

if (hasPrerenderedContent) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
