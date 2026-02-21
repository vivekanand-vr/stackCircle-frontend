/**
 * Axios API Client
 * 
 * Configured HTTP client with interceptors for authentication,
 * error handling, and request/response transformation
 */

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { API_CONFIG, STORAGE_KEYS, COOKIE_CONFIG } from '@/config/env';
import type { ApiResponse } from '@/lib/types/common.types';

/**
 * Create axios instance with base configuration
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for cookies
});

/**
 * Request Interceptor
 * - Adds authentication token to requests
 * - Logs requests in development mode
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage
    const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;

    // Add Authorization header if token exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📤 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
        params: config.params,
        hasToken: !!token,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * - Handles token expiry on 401 errors
 * - Transforms error responses
 * - Logs responses in development mode
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    // Log successful response in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📥 API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data,
      });
    }

    return response;
  },
  async (error: AxiosError<ApiResponse>) => {
    // Log error in development
    if (process.env.NODE_ENV === 'development') {
      console.error('❌ API Error:', {
        status: error.response?.status,
        url: error.config?.url,
        message: error.response?.data?.message || error.message,
        errors: error.response?.data?.errors,
      });
    }

    // Handle 401 Unauthorized - Token expired or invalid
    if (error.response?.status === 401) {
      const errorMessage = error.response?.data?.message || '';
      
      // Check if it's a token expiry issue
      if (errorMessage.toLowerCase().includes('token') || errorMessage.toLowerCase().includes('unauthorized')) {
        console.warn('Token expired or invalid - clearing auth data');
        clearAuthData();
        
        // Redirect to login page
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
      }
    }

    // Handle other error statuses
    const errorMessage = error.response?.data?.message || error.message || 'An unexpected error occurred';
    const errorData: ApiResponse = {
      success: false,
      message: errorMessage,
      errors: error.response?.data?.errors || [],
    };

    // For specific error codes, you can add custom handling
    switch (error.response?.status) {
      case 400:
        console.warn('Bad Request:', errorMessage);
        break;
      case 403:
        console.warn('Forbidden:', errorMessage);
        break;
      case 404:
        console.warn('Not Found:', errorMessage);
        break;
      case 500:
        console.error('Server Error:', errorMessage);
        break;
      default:
        break;
    }

    return Promise.reject(errorData);
  }
);

/**
 * Clear authentication data
 */
function clearAuthData(): void {
  // Clear localStorage
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
  }
  
  // Clear cookies (if any)
  Cookies.remove(COOKIE_CONFIG.ACCESS_TOKEN, { path: '/' });
  Cookies.remove(COOKIE_CONFIG.REFRESH_TOKEN, { path: '/' });
}

/**
 * Helper function to check if user is authenticated
 */
export function isAuthenticated(): boolean {
  const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;
  return !!token;
}

/**
 * Helper function to get stored auth token
 */
export function getAuthToken(): string | null {
  return typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;
}

/**
 * Helper function to store auth tokens
 */
export function storeAuthTokens(accessToken: string, refreshToken?: string, rememberMe: boolean = false): void {
  // Store in localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    if (refreshToken) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }
    if (rememberMe) {
      localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, 'true');
    }
  }
}

/**
 * Export configured axios instance and helper functions
 */
export default apiClient;
export { clearAuthData, storeAuthTokens, getAuthToken };
