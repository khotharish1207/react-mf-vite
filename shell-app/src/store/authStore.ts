import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type UserRole = "admin" | "user";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthStore {
  user: AuthUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,

      login: (email, password) => {
        const normalizedEmail = email.trim().toLowerCase();

        // Demo-only credentials. Replace with an identity provider/API.
        if (password !== "Password123!") {
          return false;
        }

        const isAdmin = normalizedEmail === "admin@demo.com";

        if (
          normalizedEmail !== "admin@demo.com" &&
          normalizedEmail !== "user@demo.com"
        ) {
          return false;
        }

        set({
          user: {
            id: isAdmin ? "1" : "2",
            name: isAdmin ? "Demo Admin" : "Demo User",
            email: normalizedEmail,
            role: isAdmin ? "admin" : "user",
          },
        });

        return true;
      },

      logout: () => set({ user: null }),
    }),
    {
      name: "micro-frontend-auth",
      storage: createJSONStorage(() => sessionStorage),
      version: 1,
      partialize: (state) => ({
        user: state.user,
      }),
    },
  ),
);
