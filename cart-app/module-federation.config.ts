import { createModuleFederationConfig } from "@module-federation/vite";

export default createModuleFederationConfig({
  name: "cart",
  filename: "remoteEntry.js",

  exposes: {
    "./CartSummary": "./src/components/CartSummary.tsx",
  },

  shared: ["react", "react-dom"],

   dts: false,
});
