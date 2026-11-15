import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider.tsx"
import type { ReactNode } from "react";

interface ProtectedRouteProps {
    allowedRoles: string[];
    children: ReactNode;
}

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
    const { token, role } = useAuth();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}