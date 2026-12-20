import { NavLink, Outlet } from 'react-router-dom';


export default function Layout() {
  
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