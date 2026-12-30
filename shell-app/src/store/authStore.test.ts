import { beforeEach, describe, expect, it } from "vitest";
import { useAuthStore } from "./authStore";

describe("authStore", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it("should authenticate a valid admin user", async () => {
    await useAuthStore.getState().login("admin@demo.com", "Password123!");

    expect(useAuthStore.getState().user).toMatchObject({
      email: "admin@demo.com",
      role: "admin",
    });
  });

  it("should authenticate a valid regular user", async () => {
    await useAuthStore.getState().login("user@demo.com", "Password123!");

    expect(useAuthStore.getState().user).toMatchObject({
      email: "user@demo.com",
      role: "user",
    });
  });

  it("should clear authentication state on logout", async () => {
    await useAuthStore.getState().login("admin@demo.com", "Password123!");

    useAuthStore.getState().logout();

    expect(useAuthStore.getState().user).toBeNull();
  });
});
