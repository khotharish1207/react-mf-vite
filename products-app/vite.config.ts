
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { federation } from "@module-federation/vite";
import { createMfConfig } from "./module-federation.config.ts";

export default defineConfig(({ mode }) => {
  const env = {
    ...loadEnv(mode, process.cwd(), ""),
    MODE: mode,
  };

  const mfConfig = createMfConfig(env);

  return {
    base: "/react-mf-vite/products/",

    devtools: {
      apply: "serve",
    },

    plugins: [react(), federation(mfConfig)],

    server: {
    port: 5001,
      strictPort: true,
    origin: "http://localhost:5001",
    },

    preview: {
    port: 5001,
      strictPort: true,
    },

    build: {
      target: "chrome89",
    },
  };
});
