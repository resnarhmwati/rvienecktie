import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://rvienecktie.web.id",
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  integrations: [sitemap()],
});