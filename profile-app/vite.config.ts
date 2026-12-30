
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
    base: "/react-mf-vite/profile/",

    devtools: {
      apply: "serve",
    },

    plugins: [react(), federation(mfConfig)],

    server: {
    port: 5003,
      strictPort: true,
    origin: "http://localhost:5003",
    },

    preview: {
    port: 5003,
      strictPort: true,
    },

    build: {
      target: "chrome89",
    },
  };
});
