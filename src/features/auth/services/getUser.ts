import { request } from "./apiClient";
import type { User } from "../context/AuthContext";

export const getUser = (accessToken: string) =>
    request<User>("/user", {
        method: "GET",
        accessToken,
        fallbackMessage: "Failed to fetch user data",
    });