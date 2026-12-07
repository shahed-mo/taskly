export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const authUrl = (path: string) => `${SUPABASE_URL}/auth/v1${path}`;

export const getHeaders = (accessToken?: string): Record<string, string> => ({
    "Content-Type": "application/json",
    apikey: SUPABASE_KEY,
    ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
});