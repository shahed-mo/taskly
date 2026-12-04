import { getValidSession } from "../utils/authStorage";
import { Navigate, Outlet } from "react-router";
import { useEffect, useState } from "react";

const GuestRoute = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await getValidSession();
        setIsAuthenticated(!!session);
      } catch (error) {
        console.error(error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  if (isLoading) {
    return (
      <div
        role="status"
        className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50"
      >
        <div
          aria-hidden="true"
          className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
        />
        <p className="text-sm font-medium text-blue-600">
          Checking your session...
        </p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/project" replace />;
  }

  return <Outlet />;
};

export default GuestRoute;