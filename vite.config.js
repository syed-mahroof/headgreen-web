import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Sitemap from "vite-plugin-sitemap";

export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: "https://www.headgreen.in",
      dynamicRoutes: [
        "/about",
        "/corporate",
        "/book",
        "/partner",
        "/careers",
        "/privacy",
        "/terms",
        "/blog",
        "/kochi-infopark",
        "/smartcity-kakkanad",
        "/airport-transfer"
      ],
      changefreq: {
        "/": "weekly",
        "/corporate": "weekly",
        "/blog": "weekly",
        "*": "monthly",
        "/privacy": "yearly",
        "/terms": "yearly",
      },
      priority: {
        "/": 1.0,
        "/corporate": 0.9,
        "/partner": 0.8,
        "/airport-transfer": 0.8,
        "/kochi-infopark": 0.8,
        "/smartcity-kakkanad": 0.8,
        "/about": 0.7,
        "/book": 0.7,
        "*": 0.6,
        "/privacy": 0.3,
        "/terms": 0.3,
      },
      lastmod: new Date(),
      robots: [{
        userAgent: "*",
        allow: "/",
      }],
    })
  ],
  build: { outDir: "dist" },
});
