import { Link } from 'react-router-dom';
import styles from './UnauthorizedPage.module.css';

function UnauthorizedPage() {
    return (
        <div className={styles.unauthorizedPage}>
            <div className={styles.content}>
                <h1 className={styles.errorCode}>403</h1>

                <h2 className={styles.heading}>Access Denied</h2>

                <p className={styles.description}>
                    You are authenticated, but you don't have permission
                    to access this resource.
                </p>

                <Link className={styles.homeLink} to="/products">
                    Return to Products
                </Link>
            </div>
        </div>
    );
}

export default UnauthorizedPage;