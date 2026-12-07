import { request } from "./apiClient";

export const refreshToken = (token: string) =>
    request("/token?grant_type=refresh_token", {
        body: { refresh_token: token },
        fallbackMessage: "Session expired. Please log in again.",
    });