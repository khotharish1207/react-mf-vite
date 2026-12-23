import { useCartStore } from 'shell/store';
import { useAuthStore } from 'shell/auth';

import { useProducts } from '../hooks/useProducts';

// const products = [
//   { id: 1, name: 'Laptop', price: 65000 },
//   { id: 2, name: 'Headphones', price: 2500 },
//   { id: 3, name: 'Keyboard', price: 1800 },
// ];

const App = () => {
  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const user = useAuthStore((state: any) => state.user);
  const { products, loading, error } = useProducts();

  function getProductList() {
    if (loading) {
      return <p>Loading products...</p>;
    }

    if (error) {
      return (
        <div role="alert">
          <h2>Unable to load products</h2>
          <p>{error}</p>
        </div>
      );
    }

    return <div className="products-list">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>₹{product.price.toLocaleString('en-IN')}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  }



  return (
    <section>
      <h2>Products</h2>

      <p>Welcome, {user?.name}</p>


      {getProductList()}


    </section>
  );
};

export default App;