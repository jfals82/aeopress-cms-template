// Post-build step (runs via `npm run build`):
//   1. Moves dist/cms-templates/** into private .aeo/cms/{key}/{show,index}.html
//   2. Un-escapes the aeo markers Astro HTML-escaped
//   3. Bundles every stylesheet the templates reference into /assets/aeo-cms.css
//   4. Prepends a GENERATED FILE banner to each template
//   5. Writes aeo-cms.json from src/cms/collections.mjs
//   6. Strips all dev-only pages (preview hub + generator pages) from dist/
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { collections } from "../src/cms/collections.mjs";

const BANNER =
  "<!-- GENERATED FILE — do not edit. Edit src/cms/*.astro and src/styles/cms.css, then run: npm run build -->";
const CSS_LINK_RE = /<link\s[^>]*href="(\/_astro\/[^"]+\.css)"[^>]*>/g;

const unescapeMarkers = (html) =>
  html.replace(/(?:&lt;|&#60;)!-- aeo:([a-z_]+) --(?:&gt;|&#62;|>)/g, "<!-- aeo:$1 -->");

// Collect the hashed stylesheets each template links, and rewrite the links to
// the one stable public asset shipped with the deploy.
const cssFiles = [];
function rewriteCssLinks(html) {
  let first = true;
  return html.replace(CSS_LINK_RE, (_tag, href) => {
    if (!cssFiles.includes(href)) cssFiles.push(href);
    if (!first) return "";
    first = false;
    return '<link rel="stylesheet" href="/assets/aeo-cms.css">';
  });
}

function template(path) {
  let html = unescapeMarkers(readFileSync(path, "utf8"));
  html = rewriteCssLinks(html);
  return html.replace(/<!doctype html>/i, (m) => `${m}\n${BANNER}`);
}

for (const key of Object.keys(collections)) {
  mkdirSync(`.aeo/cms/${key}`, { recursive: true });
  writeFileSync(`.aeo/cms/${key}/show.html`, template(`dist/cms-templates/${key}/show/index.html`));
  writeFileSync(`.aeo/cms/${key}/index.html`, template(`dist/cms-templates/${key}/list/index.html`));
}

mkdirSync("dist/assets", { recursive: true });
writeFileSync(
  "dist/assets/aeo-cms.css",
  cssFiles.map((href) => readFileSync(`dist${href}`, "utf8")).join("\n")
);

writeFileSync(
  "aeo-cms.json",
  JSON.stringify(
    {
      collections: Object.fromEntries(
        Object.entries(collections).map(([key, c]) => [
          key,
          {
            name: c.name,
            description: c.description,
            type: c.type,
            index_path: c.index_path,
            path_pattern: c.path_pattern,
            templates: {
              show: `.aeo/cms/${key}/show.html`,
              index: `.aeo/cms/${key}/index.html`,
            },
            fields: c.fields,
            sort: c.sort,
          },
        ])
      ),
    },
    null,
    2
  ) + "\n"
);

// Dev-only pages must never ship.
rmSync("dist/cms-templates", { recursive: true, force: true });
rmSync("dist/cms-preview", { recursive: true, force: true });
rmSync("dist/index.html", { force: true });

console.log(
  `Wrote .aeo/cms/{${Object.keys(collections).join(",")}}/{show,index}.html, ` +
    "aeo-cms.json, dist/assets/aeo-cms.css; stripped dev-only pages from dist/."
);
