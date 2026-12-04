import { Outlet } from "react-router"
import { useEffect, useState } from "react";
import { getValidSession } from "../features/auth/utils/authStorage";
import { getUser } from "../features/auth/sevices/getUser";
import Navbar from "../Ui/organisms/Navbar";
import Sidebar from "../Ui/organisms/Sidebar";
import MobileBottomNav from "./MobileBottomNav";
type User = {
  user_metadata: {
    name: string;
    job_title: string;
  };
};
const AuthLayout = () => {
  const [user, setUser] = useState<User|null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(()=>{
    const fetchUser = async()=>{
     try {
  const session = await getValidSession();

  if (!session) {
    throw new Error("No valid session found");
  }

  const userData = await getUser(session.access_token);
  setUser(userData);
} catch(err) {
  setError(
    err instanceof Error ? err.message : "Something went wrong"
  );
} finally {
  setIsLoading(false);
}
    }
     fetchUser();

  },[])
  

if (isLoading) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background-card">
      <div className="flex flex-col items-center gap-4">
        <div className="size-10 animate-spin rounded-full border-4 border-primary-dark/20 border-t-primary-dark" />

        <p className="text-sm font-medium text-primary-dark">
          Loading your account...
        </p>
      </div>
    </div>
  );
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
    <div className="flex h-screen">
      {/* sidebar */}
      <Sidebar  isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}/>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* navbar */}
        <Navbar name={user?.user_metadata.name}
         jobTitle={user?.user_metadata.job_title}
          onMenuClick={() => setIsSidebarOpen(true)}
         />
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <Outlet />
        </main>
        <MobileBottomNav />
      </div>
    </div>
  )
}

export default AuthLayout