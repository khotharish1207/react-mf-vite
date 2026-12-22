
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

import styles from './LoginPage.module.css';

function LoginPage() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const user = useAuthStore((state) => state.user);

    const [email, setEmail] = useState('user@demo.com');
    const [password, setPassword] = useState('Password123!');
    const [error, setError] = useState('');

    if (user) {
        navigate('/products', { replace: true });
        return null;
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const success = login(email, password);

        if (success) {
            setError('');
            navigate('/products', { replace: true });
        } else {
            setError('Invalid email or password.');
        }
    };


    return (
        <div className={styles.loginPage}>
            <div className={styles.loginCard}>
                <h2 className={styles.heading}>Welcome Back</h2>

                <p className={styles.subtitle}>
                    Sign in to your Micro Frontend Application
                </p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {error && (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    )}

                    <button className={styles.loginButton} type="submit">
                        Sign In
                    </button>
                </form>

                <div className={styles.demoCredentials}>
                    <strong>Demo Credentials</strong>
                    <br />
                    Admin: admin@demo.com
                    <br />
                    User: user@demo.com
                    <br />
                    Password: Password123!
                </div>
            </div>
        </div>
    );

}

export default LoginPage;
