// Collection definitions — the single source of truth for the aeo-cms.json
// manifest, the generated templates, and the local preview routes.
//
// AI companion (`byo_cms`) sites must mirror the organization's existing
// collections exactly: run `list_cms_collections` via the aeopress MCP and
// copy each collection's key, path_pattern, index_path, and fields here.
export const collections = {
  blog: {
    name: "Blog",
    description: "News, updates, and articles.",
    type: "Article",
    index_path: "/blog/",
    path_pattern: "/blog/{slug}/",
    fields: [
      { key: "title", label: "Title", type: "string", required: true },
      { key: "summary", label: "Summary", type: "text" },
      { key: "content", label: "Content", type: "markdown", required: true },
      { key: "published_at", label: "Published At", type: "datetime" },
    ],
    sort: { field: "published_at", direction: "desc" },
  },
};
