import { useEffect, useState } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
}

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 65000 },
  { id: 2, name: "Headphones", price: 2500 },
  { id: 3, name: "Keyboard", price: 1800 },
];


export async function fetchProducts(): Promise<Product[]> {
  // Simulate network latency
  return await new Promise((resolve) => setTimeout(() => resolve(PRODUCTS), 1000));

  // Simulate API failure
  throw new Error("Unable to fetch products. Please try again.");
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading, error };
}

/** with API intergrated if used */
// import { useEffect, useState } from "react";

// export interface Product {
//   id: number;
//   name: string;
//   price: number;
// }

// export function useProducts() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const controller = new AbortController();

//     async function fetchProducts() {
//       try {
//         setLoading(true);
//         setError(null);

//         const response = await fetch("/api/products", {
//           signal: controller.signal,
//         });

//         if (!response.ok) {
//           throw new Error(`Request failed: ${response.status}`);
//         }

//         const data: Product[] = await response.json();
//         setProducts(data);
//       } catch (err) {
//         if (controller.signal.aborted) return;

//         setError(
//           err instanceof Error ? err.message : "Unable to load products",
//         );
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     fetchProducts();

//     return () => controller.abort();
//   }, []);

//   return { products, loading, error };
// }
