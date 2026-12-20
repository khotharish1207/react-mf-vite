import { createModuleFederationConfig } from "@module-federation/vite";

import packageJson from "./package.json" with { type: "json" };

export default createModuleFederationConfig({
  name: "products",
  filename: "remoteEntry.js",

  exposes: {
    "./ProductList": "./src/components/ProductList.tsx",
  },

  remotes: {
    shell: {
      type: "module",
      name: "shell-app",
      entry: "http://localhost:5000/remoteEntry.js",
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
