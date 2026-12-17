import { lazy, Suspense } from 'react';

const CartSummary = lazy(
    () => import('cart/CartSummary')
);

export default function CartPage() {
    return (
        <Suspense fallback={<p>Loading Cart...</p>}>
            <CartSummary />
        </Suspense>
    );
}