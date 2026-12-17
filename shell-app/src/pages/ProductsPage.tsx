import { lazy, Suspense } from 'react';

const ProductList = lazy(
    () => import('products/ProductList')
);

export default function ProductsPage() {
    return (
        <Suspense fallback={<p>Loading Products...</p>}>
            <ProductList />
        </Suspense>
    );
}