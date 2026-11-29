const APP_URL = "https://disclosure-checklist.vercel.app";

const IFRSdisclosurechecklist = () => (
  /* Cross-origin HTTPS iframe: allow-same-origin grants the embedded app its own origin (not the parent's) */
  <iframe
    src={APP_URL}
    title="IFRS Disclosure Checklist"
    className="block w-screen h-screen border-0"
    allow="clipboard-write"
    sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox"
    referrerPolicy="no-referrer"
  />
);

export default IFRSdisclosurechecklist;
