import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AuthLoading from "./AuthLoading";

const ProtectedRoute = () => {
    const { status } = useAuth();

    if (status === "loading") {
        return <AuthLoading />;
    }

    if (status === "unauthenticated") {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;