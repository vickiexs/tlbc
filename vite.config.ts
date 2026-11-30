import { defineConfig } from "vite";
import { resolve } from "path";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {
    // Sanity CORS only allows this origin, so fail loudly instead of drifting to 5174
    port: 5173,
    strictPort: true,
    // Dev only: lets the site be opened from another device on the network
    // (npm run dev -- --host). Sanity's CORS list only has localhost:5173, so
    // from any other address src/client.ts sends its requests through here.
    proxy: {
      "/sanity-api": {
        target: "https://iarvujrb.api.sanity.io",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/sanity-api/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("origin"));
        },
      },
    },
  },
  optimizeDeps: {
    include: [
      "react-fast-compare",
      "invariant",
      "shallowequal",
      "react-helmet-async",
    ],
    exclude: ["portabletext_react"],
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        fourzerofour: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
});
