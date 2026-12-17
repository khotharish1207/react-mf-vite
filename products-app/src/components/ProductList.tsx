import {
  CART_ADD_EVENT,
  type CartEventDetail,
} from '../types/cart';

const products: CartEventDetail[] = [
  { id: 1, name: 'Laptop', price: 75000 },
  { id: 2, name: 'Smartphone', price: 35000 },
  { id: 3, name: 'Headphones', price: 5000 },
];

export default function ProductList() {
  const addToCart = (product: CartEventDetail) => {
    window.dispatchEvent(
      new CustomEvent<CartEventDetail>(CART_ADD_EVENT, {
        detail: product,
      })
    );
  };

  return (
    <section>
      <h2>Products</h2>

      {products.map((product) => (
        <article key={product.id}>
          <h3>{product.name}</h3>

          <p>
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </article>
      ))}
    </section>
  );
}