
import { refreshToken } from "../sevices/refreshToken";

type Session = {
    expires_at: number;
    refresh_token: string;
    access_token: string;
};

export const saveSession = (
    session: unknown,
    rememberMe: boolean
) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    const expiresAt = rememberMe
        ? Date.now() + 30 * 24 * 60 * 60 * 1000
        : null;

    const sessionDate = {
        session,
        expiresAt
    };

    storage.setItem("session", JSON.stringify(sessionDate));
};

export const getSession = () => {
    const sessions =
        localStorage.getItem("session") ||
        sessionStorage.getItem("session");

    if (!sessions) {
        return null;
    }

    const sessionData = JSON.parse(sessions);

    if (sessionData.expiresAt && Date.now() > sessionData.expiresAt) {
        localStorage.removeItem("session");
        sessionStorage.removeItem("session");

        return null;
    }

    return sessionData.session;
};

export const isTokenExpired = (session: Session) => {
    return Date.now() >= session.expires_at * 1000;
};

export const getValidSession = async () => {
    const session = getSession();

    if (!session) {
        return null;
    }

    if (!isTokenExpired(session)) {
        return session;
    }

    try {
        const newSession = await refreshToken(session.refresh_token);

        const isRememberMe = Boolean(
            localStorage.getItem("session")
        );

        const storage = isRememberMe ? localStorage : sessionStorage;

        const storedData = JSON.parse(storage.getItem("session")!);

        storage.setItem(
            "session",
            JSON.stringify({
                ...storedData,
                session: newSession
            })
        );

        return newSession;
    } catch {
        localStorage.removeItem("session");
        sessionStorage.removeItem("session");

        return null;
    }
};
