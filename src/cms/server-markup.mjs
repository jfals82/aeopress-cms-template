// Mimics exactly what aeo.press injects for each template marker at publish
// time, so the local preview is faithful to production. Used only by the
// /cms-preview/ routes — never shipped.

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// <!-- aeo:published_at --> renders like "July 12, 2026".
export const formatPublishedAt = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

// Exact replacement for <!-- aeo:entries -->.
export function entriesHtml(entries, pathPattern) {
  if (!entries.length) return `<p class="empty">No entries yet.</p>`;
  const items = entries.map((e) => {
    const href = pathPattern.replace("{slug}", e.slug);
    const summary = e.summary
      ? ` <span class="summary">${esc(e.summary)}</span>`
      : "";
    return `<li><a href="${esc(href)}">${esc(e.title)}</a>${summary}</li>`;
  });
  return `<ul class="entries">\n${items.join("\n")}\n</ul>`;
}

// aeo.press may append this related-links block to <!-- aeo:content --> when an
// entry has connections; previewing it keeps `.aeo-related` styled.
export const relatedSampleHtml = () =>
  `\n<nav class="aeo-related" aria-label="Related"><h2>Related</h2><ul>\n` +
  `<li><a href="#">A related entry</a></li>\n` +
  `<li><a href="#">An external link</a></li>\n</ul></nav>`;
