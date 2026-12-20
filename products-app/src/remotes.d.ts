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
