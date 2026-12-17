const products = [
  { id: 1, name: 'Laptop', price: 75000 },
  { id: 2, name: 'Smartphone', price: 35000 },
  { id: 3, name: 'Headphones', price: 5000 },
];

export default function ProductList() {
  return (
    <section>
      <h2>Products</h2>

      <div>
        {products.map((product) => (
          <article key={product.id}>
            <h3>{product.name}</h3>
            <p>₹{product.price.toLocaleString('en-IN')}</p>
          </article>
        ))}
      </div>
    </section>
  );
}