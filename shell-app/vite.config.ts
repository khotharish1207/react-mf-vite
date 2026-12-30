
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { federation } from "@module-federation/vite";

import { createMfConfig } from "./module-federation.config.ts";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = {
    ...loadEnv(mode, process.cwd(), ""),
    MODE: mode,
  };

  const mfConfig = createMfConfig(env);

  return {
    base: "/react-mf-vite/shell/",

    devtools: {
      apply: "serve",
    },

    plugins: [react(), federation(mfConfig)],

    server: {
      port: 5000,
      strictPort: true,
      origin: "http://localhost:5000",
    },

    preview: {
      port: 5000,
      strictPort: true,
    },

    build: {
      target: "chrome89",
    },
  };
});
