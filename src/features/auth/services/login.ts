import { request } from "./apiClient";

export const login = (data: { email: string; password: string }) =>
    request("/token?grant_type=password", {
        body: {
            email: data.email,
            password: data.password,
        },
        fallbackMessage: "Login failed. Please try again.",
        messages: {
            invalid_credentials: "Invalid email or password.",
            invalid_grant: "Invalid email or password.",
        },
    });