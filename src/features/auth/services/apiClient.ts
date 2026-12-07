import { authUrl, getHeaders } from "./supabaseConfig";

export class ApiError extends Error {
    status: number;
    code?: string;

    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.code = code;
    }
}

const NETWORK_MESSAGE =
    "Network error. Please check your connection and try again.";
const RATE_LIMIT_MESSAGE =
    "Too many requests. Please wait a moment and try again.";
const SERVER_MESSAGE =
    "Something went wrong on our side. Please try again later.";
const UNEXPECTED_MESSAGE =
    "Unexpected response from the server. Please try again.";

type ParseOptions = {
    fallbackMessage: string;
    // Friendly messages keyed by the error code returned by Supabase
    messages?: Record<string, string>;
    // Allow an empty body on success (e.g. logout returns 204)
    allowEmpty?: boolean;
};

const asRecord = (value: unknown): Record<string, unknown> | null =>
    value && typeof value === "object"
        ? (value as Record<string, unknown>)
        : null;

const asString = (value: unknown): string | undefined =>
    typeof value === "string" && value.trim() ? value : undefined;

// Supabase auth errors come in a few shapes:
// { code, error_code, msg } | { error, error_description } | { message }
const extractMessage = (body: Record<string, unknown> | null) => {
    if (!body) return undefined;

    return (
        asString(body.msg) ??
        asString(body.message) ??
        asString(body.error_description) ??
        asString(asRecord(body.error)?.message)
    );
};

const extractCode = (body: Record<string, unknown> | null) => {
    if (!body) return undefined;

    return asString(body.error_code) ?? asString(body.error);
};

// null = empty body, undefined = body that is not valid JSON
const readBody = async (response: Response): Promise<unknown> => {
    const text = await response.text();

    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return undefined;
    }
};

const resolveErrorMessage = (
    status: number,
    code: string | undefined,
    serverMessage: string | undefined,
    { fallbackMessage, messages }: ParseOptions
) => {
    // Never show raw server details for rate limits or server failures
    if (status === 429) return RATE_LIMIT_MESSAGE;
    if (status >= 500) return SERVER_MESSAGE;

    return (code && messages?.[code]) ?? serverMessage ?? fallbackMessage;
};

export const parseResponse = async <T = unknown>(
    response: Response,
    options: ParseOptions
): Promise<T> => {
    const body = await readBody(response);

    if (!response.ok) {
        const record = asRecord(body);
        const code = extractCode(record);

        throw new ApiError(
            resolveErrorMessage(
                response.status,
                code,
                extractMessage(record),
                options
            ),
            response.status,
            code
        );
    }

    if (body === null && options.allowEmpty) {
        return null as T;
    }

    if (!asRecord(body)) {
        throw new ApiError(
            UNEXPECTED_MESSAGE,
            response.status,
            "unexpected_response"
        );
    }

    return body as T;
};

type RequestOptions = ParseOptions & {
    method?: "GET" | "POST";
    body?: unknown;
    accessToken?: string;
};

export const request = async <T = unknown>(
    path: string,
    { method = "POST", body, accessToken, ...parseOptions }: RequestOptions
): Promise<T> => {
    let response: Response;

    try {
        response = await fetch(authUrl(path), {
            method,
            headers: getHeaders(accessToken),
            ...(body !== undefined && { body: JSON.stringify(body) }),
        });
    } catch {
        throw new ApiError(NETWORK_MESSAGE, 0, "network_error");
    }

    return parseResponse<T>(response, parseOptions);
};