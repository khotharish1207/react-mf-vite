
import { lazy, Suspense } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import RemoteLoading from '../components/RemoteLoading';

const CartApp = lazy(() => import('cart/CartSummary'));

export default function CartPage() {
    return (
        <ErrorBoundary remoteName="Cart">
            <Suspense fallback={<RemoteLoading remoteName="Cart" />}>
                <CartApp />
            </Suspense>
        </ErrorBoundary>
    );
}
