import { Outlet } from "react-router";
import { useState } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";
import AuthLoading from "../features/auth/components/AuthLoading";
import Navbar from "../Ui/organisms/Navbar";
import Sidebar from "../Ui/organisms/Sidebar";
import MobileBottomNav from "./MobileBottomNav";
import Toast from "../Ui/atoms/Toast";
import { ActiveProjectProvider } from "../features/projects/context/ActiveProjectProvider";
const AuthLayout = () => {
  const {
    status,
    user,
    error,
    logoutError,
    clearLogoutError
} = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (status === "loading") {
    return <AuthLoading message="Loading your account..." />;
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-card px-4">
        <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-black/10 bg-white p-8 text-center shadow-sm">
          <div className="flex size-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">
            !
          </div>

          <h2 className="text-lg font-bold text-primary-dark">
            Something went wrong
          </h2>

          <p className="text-sm text-gray-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-primary-dark px-6 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <ActiveProjectProvider>
    <div className="flex h-screen">
      {/* sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* navbar */}
        <Navbar
          name={user?.user_metadata.name}
          jobTitle={user?.user_metadata.job_title}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <Outlet />
        </main>
        <MobileBottomNav />
      </div>
      {logoutError && (
    <Toast
        message={logoutError}
        onClose={clearLogoutError}
    />
)}
    </div>
    </ActiveProjectProvider>
  );
};

export default AuthLayout;