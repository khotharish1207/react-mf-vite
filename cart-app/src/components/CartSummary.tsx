import { useEffect, useState } from 'react';

import {
  CART_ADD_EVENT,
  type CartEventDetail,
} from '../types/cart';

interface CartItem extends CartEventDetail {
  quantity: number;
}

export default function CartSummary() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    return JSON.parse(
      sessionStorage.getItem('micro-frontend-cart') || '[]'
    );
  });

  useEffect(() => {
    const handleAddToCart = (event: Event) => {
      const customEvent =
        event as CustomEvent<CartEventDetail>;

      const product = customEvent.detail;

      setCartItems((previousItems) => {
        const existingItem = previousItems.find(
          (item) => item.id === product.id
        );

        if (existingItem) {
          return previousItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }

        return [
          ...previousItems,
          { ...product, quantity: 1 },
        ];
      });
    };

    window.addEventListener(
      CART_ADD_EVENT,
      handleAddToCart
    );

    return () => {
      window.removeEventListener(
        CART_ADD_EVENT,
        handleAddToCart
      );
    };
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section>
      <h2>Shopping Cart ({cartItems.length})</h2>

      {cartItems.length === 0 && (
        <p>Your cart is empty.</p>
      )}

      {cartItems.map((item) => (
        <article key={item.id}>
          <h3>{item.name}</h3>
          <p>Quantity: {item.quantity}</p>
          <p>
            Price: ₹{item.price.toLocaleString('en-IN')}
          </p>
        </article>
      ))}

      <h3>
        Total: ₹{total.toLocaleString('en-IN')}
      </h3>
    </section>
  );
}
