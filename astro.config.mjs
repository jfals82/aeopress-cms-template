import { defineConfig } from "astro/config";

// inlineStylesheets: "never" keeps CSS as <link> tags so the relocate script
// can bundle everything the CMS templates reference into /assets/aeo-cms.css.
export default defineConfig({
  build: {
    format: "directory",
    inlineStylesheets: "never",
  },
});
