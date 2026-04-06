/**
 * Shared Library Exports
 * 
 * Centralized exports for shared utilities, configurations, and helpers
 */

// Server-side fetch utilities
export {
    serverFetch,
    serverGet,
    serverPost,
    serverPut,
    serverDelete,
    ServerFetchError,
    type ServerFetchOptions,
} from './serverFetch';

// Client-side Axios instance
export { axiosInstance } from './axios';

// HTTP utilities
export { ApiError, type HttpRequestOptions } from './http';

// Environment configuration
export { env, isProduction, isDevelopment, isTest } from './env';

// Logger (if implemented)
// export { logger } from './logger';

// Utility functions
export * from './utils';

// Cache utilities
// export * from './cache';

// Host utilities
// export * from './host';
