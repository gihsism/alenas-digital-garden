import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "dist");
const SSR_DIR = path.join(ROOT, "dist-ssr");

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function applyRouteSeo(template, routePath, seo) {
  if (routePath === "/") {
    return template;
  }

  let html = template;
  const escapedTitle = escapeHtmlText(seo.title);
  const escapedTitleAttr = escapeHtmlAttr(seo.title);
  const escapedDesc = escapeHtmlAttr(seo.description);
  const escapedCanonical = escapeHtmlAttr(seo.canonical);
  const escapedRobots = escapeHtmlAttr(seo.robots);
  const escapedOgType = escapeHtmlAttr(seo.ogType);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapedDesc}" />`,
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapedRobots}" />`,
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapedCanonical}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapedTitleAttr}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapedDesc}" />`,
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapedOgType}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapedCanonical}" />`,
  );
  html = html.replace(/<meta property="profile:first_name"[^>]*>\s*/g, "");
  html = html.replace(/<meta property="profile:last_name"[^>]*>\s*/g, "");
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${escapedCanonical}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapedTitleAttr}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapedDesc}" />`,
  );

  if (seo.jsonLd) {
    const safeJsonLd = JSON.stringify(seo.jsonLd, null, 2).replace(/<\//g, "<\\/");
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${safeJsonLd}\n    </script>`,
    );
  } else {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  }

  return html;
}

async function main() {
  const templatePath = path.join(DIST_DIR, "index.html");
  const template = fs.readFileSync(templatePath, "utf8");
  if (!template.includes("<!--app-html-->")) {
    throw new Error("Missing <!--app-html--> placeholder in dist/index.html");
  }

  const entryPath = path.join(SSR_DIR, "entry-server.js");
  const { render, ROUTE_SEO } = await import(pathToFileURL(entryPath).href);

  for (const [routePath, seo] of Object.entries(ROUTE_SEO)) {
    const appHtml = render(routePath);
    let pageHtml = applyRouteSeo(template, routePath, seo).replace("<!--app-html-->", () => appHtml);

    if (seo.noscriptSummary) {
      const noscriptBlock = `    <noscript><p>${escapeHtmlText(seo.noscriptSummary)}</p></noscript>\n`;
      if (!pageHtml.includes("</body>")) {
        throw new Error(`Missing </body> tag while prerendering ${routePath}`);
      }
      pageHtml = pageHtml.replace("</body>", `${noscriptBlock}  </body>`);
    }

    const outPath =
      routePath === "/"
        ? templatePath
        : path.join(DIST_DIR, routePath.replace(/^\/+/, ""), "index.html");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, "utf8");
    console.log(`Prerendered ${routePath} -> ${path.relative(ROOT, outPath)} (${pageHtml.length} bytes)`);
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
