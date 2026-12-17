import { NavLink, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import type { CartEventDetail } from '../types/cart';

const CART_ADD_EVENT = 'cart:add-item';
const CART_STORAGE_KEY = 'micro-frontend-cart';


export default function Layout() {
    useEffect(() => {
        const handleAddToCart = (event: Event) => {
            const { detail } =
                event as CustomEvent<CartEventDetail>;

            const existingItems = JSON.parse(
                sessionStorage.getItem(CART_STORAGE_KEY) || '[]'
            );

            const existingItem = existingItems.find(
                (item: CartEventDetail) => item.id === detail.id
            );

            const updatedItems = existingItem
                ? existingItems.map((item: CartEventDetail & { quantity: number }) =>
                    item.id === detail.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
                : [...existingItems, { ...detail, quantity: 1 }];

            sessionStorage.setItem(
                CART_STORAGE_KEY,
                JSON.stringify(updatedItems)
            );
        };

        window.addEventListener(CART_ADD_EVENT, handleAddToCart);

        return () => {
            window.removeEventListener(CART_ADD_EVENT, handleAddToCart);
        };
    }, []);
    return (
        <div className="app">
            <header>
                <h1>Micro Frontend Store</h1>

                <nav>
                    <NavLink to="/" end>
                        Home
                    </NavLink>

                    <NavLink to="/products">
                        Products
                    </NavLink>

                    <NavLink to="/cart">
                        Cart
                    </NavLink>

                    <NavLink to="/profile">
                        Profile
                    </NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>Built with React, TypeScript and Module Federation</p>
            </footer>
        </div>
    );
}