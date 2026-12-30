
import { createModuleFederationConfig } from "@module-federation/vite";

import packageJson from "./package.json" with { type: "json" };

export const createMfConfig = (env: Record<string, string>) => {
  const getRemoteEntry = (
    envName: string,
    localFallback: string,
  ) => {
    const value = env[envName];

    if (env.MODE === "production" && !value) {
      throw new Error(
        `Missing required environment variable: ${envName}`,
      );
    }

    return value || localFallback;
  };

  return createModuleFederationConfig({
    name: "shell",

    filename: "remoteEntry.js",

    exposes: {
      "./store": "./src/store/cartStore.ts",
      "./auth": "./src/store/authStore.ts",
    },

    remotes: {
      products: {
        type: "module",
        name: "products",
        entry: getRemoteEntry(
          "PRODUCTS_REMOTE_ENTRY",
          "http://localhost:5001/remoteEntry.js",
        ),
      },

      cart: {
        type: "module",
        name: "cart",
        entry: getRemoteEntry(
          "CART_REMOTE_ENTRY",
          "http://localhost:5002/remoteEntry.js",
        ),
      },

      profile: {
        type: "module",
        name: "profile",
        entry: getRemoteEntry(
          "PROFILE_REMOTE_ENTRY",
          "http://localhost:5003/remoteEntry.js",
        ),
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
