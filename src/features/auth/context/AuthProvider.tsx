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
        const session = getSession();

        // Local sign out first, so the UI never waits on the network
        requestId.current++;
        clearSession();
        setState(UNAUTHENTICATED);

        // Best effort: revoke the session on Supabase
        if (session?.access_token) {
            try {
                await logout(session.access_token);
            } catch {
                // ignore: the user is already signed out locally
            }
        }
    }, []);

    const value = useMemo(
        () => ({ ...state, refreshAuth, signOut }),
        [state, refreshAuth, signOut]
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};