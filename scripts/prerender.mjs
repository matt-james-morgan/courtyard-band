// Runs after both Vite builds (see "build" in package.json). Puts each page's content into its own
// HTML file, so search engines and AI crawlers that don't run JavaScript can read it.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

process.env.NODE_ENV = "production"; // before React loads, so it uses its production build
const { pages, render } = await import("../dist-ssr/entry-server.js");

const ROOT = '<div id="root"></div>';
const template = readFileSync("dist/index.html", "utf8");

/** Swap one part of the template, and stop the build if it isn't there. */
const swap = (html, find, to) => {
  if (html.search(find) === -1) throw new Error(`index.html has no ${find}`);
  return html.replace(find, to); // "to" is a function, so "$" in the content is left alone
};

for (const page of pages) {
  const body = render(page.path);
  if (body.replace(/<[^>]+>/g, "").trim().length < 200) throw new Error(`${page.path} rendered almost no text`);
  // "/shows" is written as shows.html, so its address has no trailing slash.
  const file = page.path === "/" ? "dist/index.html" : `dist${page.path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, swap(template, /<div id="root"><\/div>/, () => ROOT.replace("><", () => `>${body}<`)));
}

// Any other address gets a page with no content, and the app then shows its own "not found".
const shell = swap(template, /\s*<link\s+rel="canonical"[^>]*>/, () => "");
writeFileSync("dist/404.html", swap(shell, /<\/head>/, () => '  <meta name="robots" content="noindex" />\n  </head>'));

rmSync("dist-ssr", { recursive: true });
console.log(`Prerendered ${pages.length} page${pages.length === 1 ? "" : "s"}`);
