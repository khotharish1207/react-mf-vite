import { useCartStore } from 'shell/store';

const App = () => {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );
  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section>
      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <p>Total Items: {totalItems}</p>

          {items.map((item) => (
            <div key={item.id}>
              <h3>{item.name}</h3>

              <p>
                ₹{item.price.toLocaleString('en-IN')}
                {' '}× {item.quantity}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>
            Total: ₹{totalPrice.toLocaleString('en-IN')}
          </h3>

          <button onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </section>
  );
};

export default App;
