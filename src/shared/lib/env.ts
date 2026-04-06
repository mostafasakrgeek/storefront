function getEnvVar(key: string, fallback?: string): string {
    const value = process.env[key];

    if (!value && fallback === undefined) {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return value || fallback || '';
}

export const env = {
    NODE_ENV: getEnvVar('NODE_ENV', 'development'),

    // Merchant Portal Backend API
    MERCHANT_PORTAL_API_URL: getEnvVar(
        'MERCHANT_PORTAL_API_URL',
        'http://store1.yalla.online'
    ),

    // API Authentication (if needed)
    MERCHANT_PORTAL_API_KEY: getEnvVar('MERCHANT_PORTAL_API_KEY', ''),

    // Cache settings
    CONFIG_CACHE_TTL: parseInt(
        getEnvVar('CONFIG_CACHE_TTL', '300'), // 5 minutes default
        10
    ),

    // Feature flags
    ENABLE_CONFIG_CACHE: getEnvVar('ENABLE_CONFIG_CACHE', 'true') === 'true',
    ENABLE_CONFIG_VALIDATION: getEnvVar('ENABLE_CONFIG_VALIDATION', 'true') === 'true',

    API_TIMEOUT_MS: parseInt(getEnvVar('API_TIMEOUT_MS', '10000'), 10),
} as const;

console.log('[env] Loaded env:', {
    NODE_ENV: env.NODE_ENV,
    MERCHANT_PORTAL_API_URL: env.MERCHANT_PORTAL_API_URL,
    MERCHANT_PORTAL_API_KEY: env.MERCHANT_PORTAL_API_KEY ? '***set***' : '(empty)',
    CONFIG_CACHE_TTL: env.CONFIG_CACHE_TTL,
    ENABLE_CONFIG_CACHE: env.ENABLE_CONFIG_CACHE,
    ENABLE_CONFIG_VALIDATION: env.ENABLE_CONFIG_VALIDATION,
    API_TIMEOUT_MS: env.API_TIMEOUT_MS,
});

// production
export const isProduction = env.NODE_ENV === 'production';

// development
export const isDevelopment = env.NODE_ENV === 'development';

// test environment
export const isTest = env.NODE_ENV === 'test';

