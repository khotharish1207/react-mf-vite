declare module "shell/store" {
  export interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }

  export interface CartStore {
    items: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
  }

  export const useCartStore: import("zustand").UseBoundStore<
    import("zustand").StoreApi<CartStore>
  >;
}

declare module "shell/auth" {
  export type UserRole = "admin" | "user";

  export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  }

  export interface AuthStore {
    user: AuthUser | null;
    login: (email: string, password: string) => boolean;
    logout: () => void;
  }

  export const useAuthStore: <T>(selector: (state: AuthStore) => T) => T;
}
