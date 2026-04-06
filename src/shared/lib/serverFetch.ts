import { cookies, headers } from 'next/headers';
import { env } from './env';

export interface ServerFetchOptions extends RequestInit {
    auth?: boolean;
    tenantId?: string;
    timeout?: number;
}

export class ServerFetchError extends Error {
    constructor(
        message: string,
        public statusCode?: number,
        public response?: unknown
    ) {
        super(message);
        this.name = 'ServerFetchError';
    }
}

/**
 * Get tenant ID with fallback for development/localhost
 */
async function getTenantId(providedTenantId?: string): Promise<string> {
    // If tenantId is explicitly provided, use it
    if (providedTenantId) {
        return providedTenantId;
    }

    // Try to get from request headers (set by middleware)
    try {
        const headersList = await headers();
        const tenantFromHeaders = headersList.get('X-Tenant');
        if (tenantFromHeaders) {
            return tenantFromHeaders;
        }
    } catch (error) {
        console.warn('Could not retrieve headers in serverFetch:', error);
    }

    // Fallback for development/localhost
    const fallbackTenant = 'store1.yalla.online';
    console.warn(`Using fallback tenant: ${fallbackTenant}`);
    return fallbackTenant;
}

/**
 * Server-side fetch helper for Next.js App Router
 * Uses native fetch with automatic header injection
 * 
 * @param url - The URL to fetch (absolute or relative to API_URL)
 * @param options - Fetch options including auth and tenantId
 * @returns Parsed JSON response
 */
export async function serverFetch<T = unknown>(
    url: string,
    options: ServerFetchOptions = {}
): Promise<T> {
    const {
        auth = false,
        tenantId,
        timeout = env.API_TIMEOUT_MS,
        headers: customHeaders = {},
        ...fetchOptions
    } = options;

    // Build the full URL
    const baseURL = env.MERCHANT_PORTAL_API_URL;
    const fullURL = url.startsWith('http') ? url : `${baseURL}${url}`;

    // Prepare headers
    const requestHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(customHeaders as Record<string, string>),
    };

    // Add tenant ID header with automatic fallback
    const resolvedTenantId = await getTenantId(tenantId);
    requestHeaders['X-Tenant'] = resolvedTenantId;

    // Add authorization header if auth is required
    if (auth) {
        try {
            const cookieStore = await cookies();
            const token = cookieStore.get('accessToken')?.value;
            
            if (token) {
                requestHeaders['Authorization'] = `Bearer ${token}`;
            } else {
                console.warn('Auth requested but no accessToken found in cookies');
            }
        } catch (error) {
            console.error('Error reading cookies in serverFetch:', error);
        }
    }

    console.log(`[serverFetch] --> ${options.method ?? 'GET'} ${fullURL} | tenant: ${resolvedTenantId}`);

    try {
        // Create abort controller for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        const response = await fetch(fullURL, {
            cache: 'no-store', // Disable caching by default
            headers: requestHeaders,
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        // Handle HTTP errors
        if (!response.ok) {
            const errorBody = await response.text().catch(() => 'Unknown error');
            console.error(`[serverFetch] HTTP ${response.status} ${response.statusText} | url: ${fullURL} | body: ${errorBody}`);
            throw new ServerFetchError(
                `HTTP ${response.status}: ${response.statusText}`,
                response.status,
                errorBody
            );
        }

        // Get response as text first to handle non-JSON responses
        const responseText = await response.text();
        
        // Try to parse as JSON
        try {
            const data = JSON.parse(responseText);
            return data as T;
        } catch (jsonError) {
            // If JSON parsing fails, the response might be HTML or invalid
            const preview = responseText.substring(0, 100);
            throw new ServerFetchError(
                `Invalid JSON response from API. Received: ${preview}...`,
                response.status,
                responseText
            );
        }

    } catch (error) {
        if (error instanceof ServerFetchError) {
            throw error;
        }

        if (error instanceof Error) {
            if (error.name === 'AbortError') {
                console.error(`[serverFetch] Timeout after ${timeout}ms | url: ${fullURL}`);
                throw new ServerFetchError(`Request timeout after ${timeout}ms`);
            }
            console.error(`[serverFetch] Unexpected error | url: ${fullURL} | message: ${error.message}`, error);
            throw new ServerFetchError(error.message);
        }

        console.error(`[serverFetch] Unknown error | url: ${fullURL}`, error);
        throw new ServerFetchError('Unknown error occurred');
    }
}

/**
 * Helper for GET requests
 */
export async function serverGet<T = unknown>(
    url: string,
    options: ServerFetchOptions = {}
) {
    return serverFetch<T>(url, {
        ...options,
        method: 'GET',
    });
}

/**
 * Helper for POST requests
 */
export async function serverPost<T = unknown>(
    url: string,
    body: unknown,
    options: ServerFetchOptions = {}
) {
    return serverFetch<T>(url, {
        ...options,
        method: 'POST',
        body: JSON.stringify(body),
    });
}

/**
 * Helper for PUT requests
 */
export async function serverPut<T = unknown>(
    url: string,
    body: unknown,
    options: ServerFetchOptions = {}
) {
    return serverFetch<T>(url, {
        ...options,
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

/**
 * Helper for DELETE requests
 */
export async function serverDelete<T = unknown>(
    url: string,
    options: ServerFetchOptions = {}
) {
    return serverFetch<T>(url, {
        ...options,
        method: 'DELETE',
    });
}
