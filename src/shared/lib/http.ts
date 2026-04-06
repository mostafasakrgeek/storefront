import { env } from './env';
// import { logger } from './logger';

// HTTP request options
export interface HttpRequestOptions extends RequestInit {
    timeout?: number;
    retries?: number;
    retryDelay?: number;
}

// API Error class
export class ApiError extends Error {
    constructor(
        message: string,
        public statusCode?: number,
        public response?: unknown
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

// timeout promise
function createTimeout(ms: number): Promise<never> {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new ApiError(`Request timeout after ${ms}ms`));
        }, ms);
    });
}

// Sleep utility for retries
function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Main HTTP client function
async function httpRequest<T>(
    url: string,
    options: HttpRequestOptions = {}
): Promise<T> {
    const {
        timeout = env.API_TIMEOUT_MS,
        retries = 2,
        retryDelay = 1000,
        headers = {},
        ...fetchOptions
    } = options;

    // Add default headers
    const requestHeaders = {
        'Content-Type': 'application/json',
        ...(env.MERCHANT_PORTAL_API_KEY && {
            'Authorization': `Bearer ${env.MERCHANT_PORTAL_API_KEY}`,
        }),
        ...headers,
    };

    let lastError: Error | null = null;

    // Retry logic
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const response = await Promise.race([
                fetch(url, {
                    ...fetchOptions,
                    headers: requestHeaders,
                    signal: controller.signal,
                }),
                createTimeout(timeout),
            ]);

            clearTimeout(timeoutId);

            // Handle HTTP errors
            if (!response.ok) {
                const errorBody = await response.text().catch(() => 'Unknown error');
                throw new ApiError(
                    `HTTP ${response.status}: ${response.statusText}`,
                    response.status,
                    errorBody
                );
            }

            // Parse JSON response
            const data = await response.json();
            return data as T;

        } catch (error) {
            lastError = error as Error;

            // Don't retry on client errors (4xx)
            if (error instanceof ApiError && error.statusCode && error.statusCode < 500) {
                throw error;
            }

            // Log retry attempt
            if (attempt < retries) {
                // logger.warn(`Request failed, retrying (${attempt + 1}/${retries})...`, {
                //     url,
                //     error: error instanceof Error ? error.message : 'Unknown error',
                // });
                await sleep(retryDelay * (attempt + 1)); // Exponential backoff
            }
        }
    }

    // All retries exhausted
    throw lastError || new ApiError('Request failed after all retries');
}

// HTTP Client Methods
export const http = {
    async get<T>(url: string, options?: HttpRequestOptions): Promise<T> {
        return httpRequest<T>(url, { ...options, method: 'GET' });
    },

    async post<T>(url: string, body?: unknown, options?: HttpRequestOptions): Promise<T> {
        return httpRequest<T>(url, {
            ...options,
            method: 'POST',
            body: body ? JSON.stringify(body) : undefined,
        });
    },

    async put<T>(url: string, body?: unknown, options?: HttpRequestOptions): Promise<T> {
        return httpRequest<T>(url, {
            ...options,
            method: 'PUT',
            body: body ? JSON.stringify(body) : undefined,
        });
    },

    async delete<T>(url: string, options?: HttpRequestOptions): Promise<T> {
        return httpRequest<T>(url, { ...options, method: 'DELETE' });
    },

    async patch<T>(url: string, body?: unknown, options?: HttpRequestOptions): Promise<T> {
        return httpRequest<T>(url, {
            ...options,
            method: 'PATCH',
            body: body ? JSON.stringify(body) : undefined,
        });
    },
};

export function buildApiUrl(path: string, params?: Record<string, string>): string {
    const baseUrl = env.MERCHANT_PORTAL_API_URL.replace(/\/$/, '');
    const cleanPath = path.startsWith('/') ? path : `/${path}`;

    const url = new URL(`${baseUrl}${cleanPath}`);

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.append(key, value);
        });
    }

    return url.toString();
}

