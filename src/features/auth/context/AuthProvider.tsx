import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode
} from "react";
import { AuthContext, type AuthStatus, type User } from "./AuthContext";
import {
    clearSession,
    getSession,
    getValidSession
} from "../utils/authStorage";
import { getUser } from "../services/getUser";
import { logout } from "../services/logout";

type AuthState = {
    status: AuthStatus;
    user: User | null;
    error: string | null;
};

const UNAUTHENTICATED: AuthState = {
    status: "unauthenticated",
    user: null,
    error: null
};

// Pure: reads the session and the user, and returns the resulting state without touching React state
const loadAuthState = async (): Promise<AuthState> => {
    try {
        const session = await getValidSession();

        if (!session) {
            return UNAUTHENTICATED;
        }

        try {
            const user = await getUser(session.access_token);

            return { status: "authenticated", user, error: null };
        } catch (err) {
            return {
                status: "authenticated",
                user: null,
                error:
                    err instanceof Error
                        ? err.message
                        : "Something went wrong"
            };
        }
    } catch {
        return UNAUTHENTICATED;
    }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isSigningOut, setIsSigningOut] = useState(false);
    const isSigningOutRef = useRef(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);
    const [state, setState] = useState<AuthState>({
        status: "loading",
        user: null,
        error: null
    });

    // Ignores results of outdated calls (StrictMode double effect, overlapping refreshes, sign out)
    const requestId = useRef(0);

    // Initial load on mount
    useEffect(() => {
        const id = ++requestId.current;

        loadAuthState().then((next) => {
            if (id === requestId.current) {
                setState(next);
            }
        });
    }, []);

    // Called after login so the provider picks up the new session
    const refreshAuth = useCallback(async () => {
        const id = ++requestId.current;
        const next = await loadAuthState();

        if (id === requestId.current) {
            setState(next);
        }
    }, []);

  const signOut = useCallback(async () => {
    if (isSigningOutRef.current) return;

    const session = getSession();

    if (!session?.access_token) {
        setLogoutError("No active session found. Please try again.");
        return;
    }

    isSigningOutRef.current = true;
    setIsSigningOut(true);
    setLogoutError(null);

    requestId.current++;

    try {
        await logout(session.access_token);

        clearSession();
        setState(UNAUTHENTICATED);
    } catch {
        setLogoutError(
            "Logout failed, please try again."
        );
    } finally {
        isSigningOutRef.current = false;
        setIsSigningOut(false);
    }
}, []);

const clearLogoutError = useCallback(() => {
    setLogoutError(null);
}, []);

const value = useMemo(
    () => ({
        ...state,
        logoutError,
        isSigningOut,
        refreshAuth,
        signOut,
        clearLogoutError
    }),
    [
        state,
        logoutError,
        isSigningOut,
        refreshAuth,
        signOut,
        clearLogoutError
    ]
);
    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};