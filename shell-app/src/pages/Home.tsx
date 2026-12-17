import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <section>
            <h2>Welcome to our Micro Frontend Store</h2>

            <p>
                Explore independently developed application features.
            </p>

            <div>
                <Link to="/products">Explore Products</Link>
                {' | '}
                <Link to="/cart">View Cart</Link>
                {' | '}
                <Link to="/profile">View Profile</Link>
            </div>
        </section>
    );
}