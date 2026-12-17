import {
    createBrowserRouter,
} from 'react-router-dom';

import Layout from './components/Layout';

import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'products',
                element: <ProductsPage />,
            },
            {
                path: 'cart',
                element: <CartPage />,
            },
            {
                path: 'profile',
                element: <ProfilePage />,
            },
            {
                path: '*',
                element: <h2>404 - Page Not Found</h2>,
            },
        ],
    },
]);