import { lazy, Suspense } from 'react';

const ProductList = lazy(
  () => import('products/ProductList')
);

const CartSummary = lazy(
  () => import('cart/CartSummary')
);

const ProfileCard = lazy(
  () => import('profile/ProfileCard')
);

function App() {
  return (
    <main>
      <h1>Micro Frontend Application</h1>

      <p>
        React + TypeScript + Vite + Module Federation
      </p>

      <hr />

      <Suspense fallback={<p>Loading Products...</p>}>
        <ProductList />
      </Suspense>

      <hr />

      <Suspense fallback={<p>Loading Cart...</p>}>
        <CartSummary />
      </Suspense>

      <hr />

      <Suspense fallback={<p>Loading Profile...</p>}>
        <ProfileCard />
      </Suspense>
    </main>
  );
}

export default App;
