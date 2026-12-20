import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const site = new URL(process.env.SITE_URL ?? "https://akeletos.github.io/website/");

export default defineConfig({
  site: site.origin,
  base: site.pathname,
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [{
    name: "font-licenses",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        for (const font of ["dm-sans", "dm-mono"]) {
          const license = import.meta.resolve(`@akeletos/design-system/assets/fonts/${font}/OFL.txt`);
          await copyFile(new URL(license), new URL(`_astro/${font}-OFL.txt`, dir));
        }
      },
    },
  }],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
