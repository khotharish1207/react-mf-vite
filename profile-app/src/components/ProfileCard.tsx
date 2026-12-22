
import { useAuthStore } from 'shell/auth';

function App() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    if (!user) {
        return <p>Please sign in to view your profile.</p>;
    }

    return (
        <div>
            <h2>User Profile</h2>

            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>

            {user.role === 'admin' && (
                <section>
                    <h3>Admin Features</h3>
                    <p>Manage users and application settings.</p>
                </section>
            )}

            <button onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default App;
