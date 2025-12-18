import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { authFetch } from "../api/authFetch";

/**
 * ProtectedRoute component with role-based access control.
 * @param {Object} props
 * @param {React.ReactNode} props.children - The component to render if authorized
 * @param {string[]} [props.allowedRoles] - Array of role names allowed to access this route.
 *                                          If not provided, only authentication is checked.
 */
function ProtectedRoute({ children, allowedRoles }) {
    const [authState, setAuthState] = useState({
        isLoading: true,
        isAuthenticated: false,
        userRole: null
    });

    useEffect(() => {
        const checkAuthAndRole = async () => {
            try {
                // Fetch user info including role from /auth/me
                const res = await authFetch("/auth/me", { method: "GET" });

                // authFetch can return undefined if it redirects to login
                // In that case, we should also mark as not authenticated
                if (!res) {
                    setAuthState({
                        isLoading: false,
                        isAuthenticated: false,
                        userRole: null
                    });
                    return;
                }

                if (res.ok) {
                    const data = await res.json();
                    setAuthState({
                        isLoading: false,
                        isAuthenticated: true,
                        userRole: data.role
                    });
                } else {
                    // Any non-ok response means not authenticated
                    setAuthState({
                        isLoading: false,
                        isAuthenticated: false,
                        userRole: null
                    });
                }
            } catch (error) {
                console.error("Auth check failed:", error);
                setAuthState({
                    isLoading: false,
                    isAuthenticated: false,
                    userRole: null
                });
            }
        };

        checkAuthAndRole();
    }, []);

    // Show loading state
    if (authState.isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Duke ngarkuar...</p>
                </div>
            </div>
        );
    }

    // Not authenticated - redirect to login
    if (!authState.isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    // Check role authorization if allowedRoles is specified
    if (allowedRoles && allowedRoles.length > 0) {
        const hasRequiredRole = allowedRoles.includes(authState.userRole);

        if (!hasRequiredRole) {
            // Redirect to appropriate dashboard based on user's actual role
            if (authState.userRole === "Client") {
                return <Navigate to="/ClientDashboard" replace />;
            } else if (authState.userRole === "Owner" || authState.userRole === "Admin") {
                return <Navigate to="/dashboard" replace />;
            } else {
                // Unknown role - redirect to login
                return <Navigate to="/" replace />;
            }
        }
    }

    // User is authenticated and authorized
    return children;
}

export default ProtectedRoute;