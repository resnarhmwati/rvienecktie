import { defineConfig } from "astro/config";

export default defineConfig({
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  // Setelah domain final aktif, tambahkan:
  // site: "https://domain-kamu.com",
});
