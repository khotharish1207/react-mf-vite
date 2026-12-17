import { createModuleFederationConfig } from "@module-federation/vite";

export default createModuleFederationConfig({
  name: "shell",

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

  shared: ["react", "react-dom"],

  // Disable automatic remote type generation
  dts: false,
});
