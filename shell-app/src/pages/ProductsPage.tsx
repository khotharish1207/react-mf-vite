import { lazy, Suspense } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import RemoteLoading from '../components/RemoteLoading';

const ProductsApp = lazy(() => import('products/ProductList'));

export default function ProductsPage() {
    return (
        <ErrorBoundary remoteName="Products">
            <Suspense fallback={<RemoteLoading remoteName="Products" />}>
                <ProductsApp />
            </Suspense>
        </ErrorBoundary>
    );
}
