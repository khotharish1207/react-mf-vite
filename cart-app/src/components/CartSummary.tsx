const cartItems = [
    { id: 1, name: 'Laptop', quantity: 1, price: 75000 },
    { id: 2, name: 'Headphones', quantity: 2, price: 5000 },
];

export default function CartSummary() {
    const total = cartItems.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
    );

    return (
        <section>
            <h2>Shopping Cart</h2>

            {cartItems.map((item) => (
                <article key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price.toLocaleString('en-IN')}</p>
                </article>
            ))}

            <h3>Total: ₹{total.toLocaleString('en-IN')}</h3>
        </section>
    );
}
