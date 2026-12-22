import { createModuleFederationConfig } from "@module-federation/vite";

import packageJson from "./package.json" with { type: "json" };

export default createModuleFederationConfig({
  name: "shell",

  filename: "remoteEntry.js",

  exposes: {
    "./store": "./src/store/cartStore.ts",
    './auth': './src/store/authStore.ts',
  },

  remotes: {
    products: {
      type: "module",
      name: "products",
      entry: "http://localhost:5001/remoteEntry.js",
    },

    cart: {
      type: "module",
      name: "cart",
      entry: "http://localhost:5002/remoteEntry.js",
    },

    profile: {
      type: "module",
      name: "profile",
      entry: "http://localhost:5003/remoteEntry.js",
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

  // Disable automatic remote type generation
  dts: false,
});
