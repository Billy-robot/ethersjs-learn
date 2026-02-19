import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/eth-mainnet": {
        target: "https://eth.llamarpc.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/eth-mainnet/, ""),
      },
      "/api/eth-sepolia": {
        target: "https://rpc.sepolia.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/eth-sepolia/, ""),
      },
    },
  },
});
