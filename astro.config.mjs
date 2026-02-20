// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://urbana.net.br",
  output: "static",
  i18n: {
    defaultLocale: "pt",
    locales: [
      { path: "pt", codes: ["pt-BR"] },
      { path: "en", codes: ["en"] },
    ],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
