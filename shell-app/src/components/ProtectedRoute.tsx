
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore, type UserRole } from '../store/authStore';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRole?: UserRole;
}

function ProtectedRoute({
    children,
    requiredRole,
}: ProtectedRouteProps) {
    const user = useAuthStore((state) => state.user);
    const location = useLocation();

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute;
