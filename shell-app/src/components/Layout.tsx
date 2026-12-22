import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import styles from './Layout.module.css';

function Layout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h2 className={styles.brand}>Micro Frontends</h2>

        <nav className={styles.navigation}>
          <NavLink
            to="/products"
            className={({ isActive }) => isActive ? styles.active : ''}
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) => isActive ? styles.active : ''}
          >
            Cart
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) => isActive ? styles.active : ''}
          >
            Profile
          </NavLink>

          {user?.role === 'admin' && (
            <NavLink
              to="/admin"
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className={styles.userSection}>
          <span>
            {user?.name} ({user?.role})
          </span>

          <button
            className={styles.logoutButton}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;