import { refreshToken } from "../services/refreshToken";

type Session = {
    expires_at: number;
    refresh_token: string;
    access_token: string;
};

const SESSION_KEY = "session";

export const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
};

export const saveSession = (
    session: unknown,
    rememberMe: boolean
) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    clearSession();

    storage.setItem(SESSION_KEY, JSON.stringify({ session }));
};

export const getSession = () => {
    const stored =
        localStorage.getItem(SESSION_KEY) ||
        sessionStorage.getItem(SESSION_KEY);

    if (!stored) {
        return null;
    }

    let sessionData;

    try {
        sessionData = JSON.parse(stored);
    } catch {
        clearSession();
        return null;
    }

    if (!sessionData || typeof sessionData !== "object") {
        clearSession();
        return null;
    }

    return sessionData.session ?? null;
};

const isValidSession = (session: unknown): session is Session => {
    if (!session || typeof session !== "object") {
        return false;
    }

    const s = session as Partial<Session>;

    return (
        typeof s.access_token === "string" &&
        s.access_token.length > 0 &&
        typeof s.refresh_token === "string" &&
        s.refresh_token.length > 0 &&
        typeof s.expires_at === "number" &&
        Number.isFinite(s.expires_at)
    );
};

export const isTokenExpired = (session: Session) => {
    return Date.now() >= session.expires_at * 1000;
};

export const getValidSession = async () => {
    const session = getSession();

    if (!session) {
        return null;
    }

    if (!isValidSession(session)) {
        clearSession();
        return null;
    }

    if (!isTokenExpired(session)) {
        return session;
    }

    try {
        const newSession = await refreshToken(session.refresh_token);

        if (!isValidSession(newSession)) {
            throw new Error("Invalid refresh response");
        }

        const isRememberMe = Boolean(
            localStorage.getItem(SESSION_KEY)
        );

        const storage = isRememberMe ? localStorage : sessionStorage;

        const storedData = JSON.parse(storage.getItem(SESSION_KEY)!);

        storage.setItem(
            SESSION_KEY,
            JSON.stringify({
                ...storedData,
                session: newSession
            })
        );

        return newSession;
    } catch {
        clearSession();

        return null;
    }
};