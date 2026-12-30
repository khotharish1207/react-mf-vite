import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "http://localhost:5000",
    browserName: "chromium",
    headless: true,
  },
  webServer: [
    {
      command: "npm run dev",
      cwd: "../products-app",
      url: "http://localhost:5001",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run dev",
      cwd: "../cart-app",
      url: "http://localhost:5002",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run dev",
      cwd: "../profile-app",
      url: "http://localhost:5003",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run dev",
      cwd: ".",
      url: "http://localhost:5000",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
