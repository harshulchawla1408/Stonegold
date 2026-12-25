import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

/** Client-only static deployment build (Nginx / Apache / static CDNs) + prerendering support. */
export default defineConfig({
  define: { "import.meta.env.VITE_STATIC": JSON.stringify("true") },
  root: resolve("static"),
  publicDir: resolve("public"),
  resolve: { alias: { "@": resolve("src") } },
  plugins: [
    tanstackRouter({
      target: "react",
      routesDirectory: resolve("src/routes"),
      generatedRouteTree: resolve("src/routeTree.gen.ts"),
      enableRouteGeneration: false,
      autoCodeSplitting: false,
    }),
    react(),
    tailwindcss(),
  ],
  build: {
    outDir: resolve("dist-static"),
    emptyOutDir: true,
    manifest: true,
  },
});
