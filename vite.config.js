import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The React app lives in the project root. In development Vite serves it on
// http://localhost:5173 and forwards /api calls to the Express server on 4000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
