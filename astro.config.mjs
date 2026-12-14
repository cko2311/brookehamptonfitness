// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://brookehamptonfitness.com",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Anton",
      cssVariable: "--font-anton",
      options: {
        variants: [
          {
            weight: "400",
            style: "normal",
            src: ["./src/assets/fonts/Anton-Regular.woff2"]
          }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: "Plus Jakarta Sans",
      cssVariable: "--font-pjs",
      options: {
        variants: [
          {
            weight: "100,900",
            style: "normal",
            src: ["./src/assets/fonts/PlusJakartaSans-VariableFont_wght.woff2"]
          }
        ]
      }
    }
  ]
});
