import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The public REST APIs send no CORS headers, so the browser reaches them
// through the dev (and preview) server. Board reads /api/rest/... (in production
// the Vercel function in api/rest/ does the same, with a path allowlist).
// /lcd-testnet and /lcd-mainnet serve the template's own WindowStatus panel.
const rest = (target: string) => ({
  target,
  changeOrigin: true,
  rewrite: (p: string) => p.replace(/^\/lcd-(testnet|mainnet)/, ""),
});
const proxy = {
  "/lcd-testnet": rest("https://api-testnet.qore.host"),
  "/lcd-mainnet": rest("https://api.qore.host"),
  "/api/rest": {
    target: "https://api-testnet.qore.host",
    changeOrigin: true,
    rewrite: (p: string) => p.replace(/^\/api\/rest/, ""),
  },
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy },
  preview: { proxy },
  build: {
    // Split the heavy wallet/vendor code out of the first chunk so no single
    // chunk exceeds the 500 kB warning limit (was one 834 kB index chunk).
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-wagmi": ["wagmi", "viem", "@tanstack/react-query", "@qorechain/evm"],
          "vendor-rainbowkit": ["@rainbow-me/rainbowkit", "@qorechain/qorex-rainbowkit"],
          "vendor-motion": ["framer-motion", "lenis"],
        },
      },
    },
  },
});
