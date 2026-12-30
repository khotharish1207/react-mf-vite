import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";
import mfConfig from "./module-federation.config.ts";

// https://vite.dev/config/
export default defineConfig({
  base: "/react-mf-vite/cart/",

  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), federation(mfConfig)],

  server: {
    port: 5002,
    strictPort: true,
    origin: "http://localhost:5002",
  },

  preview: {
    port: 5002,
    strictPort: true,
  },

  build: {
    target: "chrome89",
  },
});
