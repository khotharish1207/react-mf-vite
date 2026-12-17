import { createModuleFederationConfig } from "@module-federation/vite";

export default createModuleFederationConfig({
  name: "profile",
  filename: "remoteEntry.js",

  exposes: {
    "./ProfileCard": "./src/components/ProfileCard.tsx",
  },

  shared: ["react", "react-dom"],

  dts: false,
});
