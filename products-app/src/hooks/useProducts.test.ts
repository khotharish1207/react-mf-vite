import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { fetchProducts } from "./useProducts";
import { useProducts } from "./useProducts";

// vi.mock("./useProducts", () => ({
//   fetchProducts: vi.fn(),
// }));

vi.mock(import("./useProducts"), async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    // your mocked methods
    fetchProducts: vi.fn(),
  };
});

describe("useProducts", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("should initially return loading state", () => {
    vi.mocked(fetchProducts).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("should load products successfully", async () => {
    const mockProducts = [
      { id: 1, name: "Laptop", price: 75000 },
      { id: 2, name: "Smartphone", price: 35000 },
    ];

    vi.mocked(fetchProducts).mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.error).toBeNull();
  });

  it("should handle product loading errors", async () => {
    vi.mocked(fetchProducts).mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBe("Unable to fetch products");
  });
});
