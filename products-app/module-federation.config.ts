
import { createModuleFederationConfig } from "@module-federation/vite";
import packageJson from "./package.json" with { type: "json" };

export const createMfConfig = (env: Record<string, string>) => {
  const shellEntry =
    env.SHELL_REMOTE_ENTRY ||
    "http://localhost:5000/remoteEntry.js";

  if (env.MODE === "production" && !env.SHELL_REMOTE_ENTRY) {
    throw new Error("Missing required environment variable: SHELL_REMOTE_ENTRY");
  }

  return createModuleFederationConfig({
    name: "products",
    filename: "remoteEntry.js",

    exposes: {
      "./ProductList": "./src/components/ProductList.tsx",
    },

    remotes: {
      shell: {
        type: "module",
        name: "shell",
        entry: shellEntry,
      },
    },

    shared: {
      react: {
        singleton: true,
        requiredVersion: packageJson.dependencies.react,
      },
      "react-dom": {
        singleton: true,
        requiredVersion: packageJson.dependencies["react-dom"],
      },
    },

    dts: false,
  });
};
