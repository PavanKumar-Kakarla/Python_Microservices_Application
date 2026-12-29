import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();

    // Wait until the authentication session is restored
    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Checking authentication...</p>
            </div>
        );
    }

    // Redirect unauthenticated users to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Allow authenticated users to access protected pages
    return <Outlet />;
}


export default ProtectedRoute;