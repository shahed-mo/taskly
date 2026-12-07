import { request } from "./apiClient";

export const logout = async (accessToken: string) => {
    await request("/logout", {
        accessToken,
        fallbackMessage: "Logout failed.",
        allowEmpty: true,
    });
};