import axios from 'axios';
import { useAuthStore } from '@/features/auth/store/authStore';
import Cookies from 'universal-cookie';

// Create helper to safely get hostname on client side
// const getTenantFromHostname = () => {
//     if (typeof window === 'undefined') return 'store1.yalla.online'; // Default or fallback for server-side
//     const hostname = window.location.hostname;

//     // Logic mirroring middleware (simplified)
//     const host = hostname.split(":")[0];
//     if (host === "localhost" || host === "127.0.0.1") {
//         return "default";
//     }
//     const parts = host.split(".");
//     if (parts.length < 3) {
//         return "default";
//     }

//     const subdomain = parts[0];
//     if (subdomain === "www" || subdomain === "paysky") {
//         return "default";
//     }

//     return subdomain;
// };

// !!!! i think we should get the token from headers instead of from the store

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://store1.yalla.online',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // 1. Handle Tenant ID
    // 1. Handle Tenant ID
    // User requested to use the full hostname as the value for X-Tenant
    let tenantUrl =
      typeof window !== 'undefined' ? window.location.hostname : 'store1.yalla.online';

    // FOR DEVELOPMENT: If on localhost, force the test tenant url
    if (tenantUrl.includes('localhost') || tenantUrl.includes('127.0.0.1')) {
      tenantUrl = 'store1.yalla.online';
    }

    if (tenantUrl && !config.headers['X-Tenant']) {
      config.headers['X-Tenant'] = tenantUrl;
    }

    // 2. Handle Auth Token
    // Prefer Zustand state, but also fall back to cookie so APIs work even after refresh.
    const cookieToken =
      typeof window !== 'undefined' ? (new Cookies().get('accessToken') ?? null) : null;
    const token = useAuthStore.getState().accessToken ?? cookieToken;
    if (token) config.headers['Authorization'] = `Bearer ${token}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error codes if needed (e.g., 401 logging out)
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAccessToken();
    }
    return Promise.reject(error);
  }
);
