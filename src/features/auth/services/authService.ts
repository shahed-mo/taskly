import { ApiError, request } from "./apiClient";

type SignUpResponse = {
    identities?: unknown[];
    user?: { identities?: unknown[] };
};

const ALREADY_REGISTERED =
    "This email is already registered. Try logging in instead.";

export const signUp = async (data: {
    name: string;
    email: string;
    password: string;
    jobTitle?: string;
}) => {
    const jobTitle = data.jobTitle?.trim();

    const result = await request<SignUpResponse>("/signup", {
        body: {
            email: data.email,
            password: data.password,
            data: {
                name: data.name,
                ...(jobTitle && { job_title: jobTitle }),
            },
        },
        fallbackMessage: "Registration failed. Please try again.",
        messages: {
            user_already_exists: ALREADY_REGISTERED,
            email_exists: ALREADY_REGISTERED,
            weak_password: "Password is too weak. Please choose a stronger one.",
            email_address_invalid: "Please enter a valid email address.",
            validation_failed: "Some of the information you entered is invalid.",
            signup_disabled: "Registration is currently unavailable.",
        },
    });

    // With email confirmation enabled, Supabase answers 200 with an empty
    // identities list when the email is already registered
    const identities = result.user?.identities ?? result.identities;

    if (Array.isArray(identities) && identities.length === 0) {
        throw new ApiError(ALREADY_REGISTERED, 422, "user_already_exists");
    }

    return result;
};