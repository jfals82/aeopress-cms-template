# aeopress-cms-template

The Astro starting point for [aeo.press](https://aeo.press) CMS sites. Edit real
source files, watch every CMS page live-reload in a local preview, then build
and deploy the templates aeo.press uses to render your published entries.

```sh
npm create astro@latest -- --template OWNER/aeopress-cms-template my-cms-site
cd my-cms-site
npm install
npm run dev
```

Open **http://localhost:4321/** — the CMS preview hub is the entry point. It
shows a live preview of every page aeo.press will publish, filled with sample
content, and reloads as you edit.

> Replace `OWNER` above with this repo's GitHub owner. You can also just
> `git clone` or `npx degit` this repo.

## How it works

aeo.press renders CMS entries server-side using HTML templates you ship
(`.aeo/cms/{collection}/show.html` + `index.html`) with markers like
`<!-- aeo:content -->`. This project generates those templates from Astro
components and gives you a faithful local preview of the result:

- **Preview routes** (`/` and `/cms-preview/…`) render your layout components
  with sample entries, substituting markers exactly the way aeo.press does.
- **Generator pages** (`src/pages/cms-templates/…`) render the same components
  with literal marker strings; `npm run build` relocates the output into
  `.aeo/cms/**`, bundles the CSS to a stable `/assets/aeo-cms.css`, and writes
  the `aeo-cms.json` manifest.

## Which file do I edit?

**Yours — edit freely (everything live-reloads):**

| File | What it controls |
| --- | --- |
| `src/styles/cms.css` | All styling for published pages |
| `src/cms/CmsShowTemplate.astro` | Entry page structure |
| `src/cms/CmsIndexTemplate.astro` | Listing page structure |
| `src/cms/CmsShell.astro` | Header, nav, footer, head tags |
| `src/cms/collections.mjs` | Collection keys, paths, fields |
| `src/cms/sample-entries.mjs` | Sample content shown in the preview |
| `src/consts.ts` | Site title/description used in the chrome |

**Generated — never edit (overwritten by `npm run build`):**
`.aeo/cms/**`, `aeo-cms.json`, `dist/**`. Each generated template starts with a
`GENERATED FILE` banner pointing back at its source.

## Ship

```sh
npm run package   # build + zip the deploy artifact (site.zip)
```

Deploy `site.zip` through the aeopress MCP server (`start_deploy` → upload →
`finalize_deploy`), then author entries in the aeo.press dashboard or via MCP.
The full marker reference lives on the preview hub.

## For AI companion (`byo_cms`) sites

Mirror your organization's existing collections exactly: run
`list_cms_collections` via MCP and copy each collection's key, `path_pattern`,
`index_path`, and fields into `src/cms/collections.mjs`. Do not invent
collections.

## License

MIT
