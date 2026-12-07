import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AuthLoading from "./AuthLoading";

const GuestRoute = () => {
    const { status } = useAuth();

    if (status === "loading") {
        return <AuthLoading />;
    }

    if (status === "authenticated") {
        return <Navigate to="/project" replace />;
    }

    return <Outlet />;
};

export default GuestRoute;