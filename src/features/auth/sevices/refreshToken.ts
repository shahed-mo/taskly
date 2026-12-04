const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const refreshToken = async (token: string) => {

    const response = await fetch(
        `${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                apiKey: SUPABASE_KEY
            },
            body: JSON.stringify({
                refresh_token: token
            })
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error("Session expired. Please log in again.");
    }

    return result;
};


