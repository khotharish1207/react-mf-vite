import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "./cartStore";

describe("cartStore", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it("should add a product to the cart", () => {
    useCartStore.getState().addToCart({
      id: 1,
      name: "Laptop",
      price: 75000,
    });

    const items = useCartStore.getState().items;

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      id: 1,
      name: "Laptop",
      price: 75000,
      quantity: 1,
    });
  });

  it("should increase quantity when adding an existing product", () => {
    const { addToCart } = useCartStore.getState();

    addToCart({
      id: 1,
      name: "Laptop",
      price: 75000,
    });

    addToCart({
      id: 1,
      name: "Laptop",
      price: 75000,
    });

    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it("should clear all cart items", () => {
    useCartStore.getState().addToCart({
      id: 1,
      name: "Laptop",
      price: 75000,
    });

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toEqual([]);
  });
});
