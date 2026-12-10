import { getToken } from "./tokenStorage";

const RAW_API_URL: string | undefined = import.meta.env.VITE_API_URL;
if (!RAW_API_URL) throw new Error("VITE_API_URL is missing in frontend/.env");

const API_URL = RAW_API_URL.replace(/\/+$/, "");
const REQUEST_TIMEOUT_MS = 60_000;
let onUnauthorized: (() => void) | null = null;

export class ApiError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number, options?: { cause?: unknown }) {
        super(message, options);
        this.statusCode = statusCode;
        this.name = "ApiError";

    }
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
    onUnauthorized = handler;
}

/**
 * Sends a request to the API and returns the parsed JSON response.
 *
 * The request is sent to `API_URL + path`. A 60-second timeout is applied,
 * and any `signal` passed in options is combined with it so either can abort the request.
 *
 * @param path - API path appended to the base URL, e.g. `"/posts"`.
 * @param options - Standard `RequestInit` options, plus:
 *   - `hasAuth` - when `true` and a token is stored, sends it as a `Bearer` token in the `Authorization` header.
 *     A JSON `Content-Type` is set automatically when a body is present and no `Content-Type` is given.
 * @returns The parsed JSON body as `T`, or `undefined` for a 204 No Content response.
 * @throws {ApiError} With status `0` if the server could not be reached (network error or timeout).
 * @throws {ApiError} With the HTTP status code if the response is not ok. The message is the
 *   response's `error` field when present, otherwise the status text. If the response was 401
 *   on an authenticated request, the unauthorized handler set by `setUnauthorizedHandler` is called first.
 */
export async function apiFetch<T>(path: string, options?: RequestInit & { hasAuth?: boolean }): Promise<T> {

    const { hasAuth, ...init } = options ?? {};
    const url: string = API_URL + path;
    const token: string | null = getToken();
    const headers = new Headers(init.headers);
    const default_signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const signal = init.signal ? AbortSignal.any([init.signal, default_signal]) : default_signal;
    if (init.body && !headers.has("Content-Type")) { headers.set("Content-Type", "application/json"); }
    if (hasAuth && token !== null) { headers.set("Authorization", `Bearer ${token}`); }

    let response: Response;

    try {
        response = await fetch(url, { ...init, headers, signal });
    } catch (err) {
        throw new ApiError("Could not reach the server", 0, { cause: err });
    }

    if (!response.ok) {
        let message = response.statusText;
        try {
            const body = await response.json();
            if (typeof body.error === "string" && body.error) message = body.error;
        } catch {
            // body wasn't JSON — keep statusText fallback
        }
        if (response.status === 401 && headers.has("Authorization") && onUnauthorized !== null) {
            onUnauthorized();
        }
        throw new ApiError(message, response.status);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}