import { createContext } from "react";

export type User = {
    user_metadata: {
        name: string;
        job_title: string;
    };
};

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export type AuthContextValue = {
    status: AuthStatus;
    user: User | null;
    error: string | null;
    isSigningOut:boolean;
    logoutError: string | null;
    refreshAuth: () => Promise<void>;
    signOut: () => Promise<void>;
    clearLogoutError: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);