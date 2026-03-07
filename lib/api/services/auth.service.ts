/**
 * Authentication Service
 * 
 * Handles all authentication-related API calls
 */

import apiClient, { storeAuthTokens, clearAuthData } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { STORAGE_KEYS } from '@/config/env';
import type { ApiResponse } from '@/lib/types/common.types';
import type {
  AuthUser,
  LoginCredentials,
  RegisterData,
  User,
  ForgotPasswordData,
  ResetPasswordData,
  ChangePasswordData,
} from '@/lib/types/user.types';

export const AuthService = {
  /**
   * Register a new user
   * Note: With email verification enabled, this returns user without token
   */
  async register(data: RegisterData): Promise<User> {
    const response = await apiClient.post<ApiResponse<{ user: User; token?: string }>>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );

    if (response.data.success && response.data.data) {
      const { user, token } = response.data.data;

      // Only store token if provided (email verification disabled)
      if (token) {
        storeAuthTokens(token);
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
        }
      }

      return user;
    }

    throw new Error(response.data.message || 'Registration failed');
  },

  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    if (response.data.success && response.data.data) {
      const { user, token } = response.data.data;

      // Store token and user data
      storeAuthTokens(token, undefined, credentials.rememberMe || false);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      }

      return user;
    }

    throw new Error(response.data.message || 'Login failed');
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      // Call logout endpoint to invalidate tokens on server
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout API call failed:', error);
      // Continue with local cleanup even if API call fails
    } finally {
      // Clear all auth data locally
      clearAuthData();
    }
  },

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    const response = await apiClient.post<
      ApiResponse<{ accessToken: string; refreshToken: string }>
    >(API_ENDPOINTS.AUTH.REFRESH, { refreshToken });

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Token refresh failed');
  },

  /**
   * Verify email with code
   */
  async verifyEmail(email: string, code: string): Promise<User> {
    const response = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
      API_ENDPOINTS.AUTH.VERIFY_EMAIL,
      { email, code }
    );

    if (response.data.success && response.data.data) {
      const { user, token } = response.data.data;

      // Store token and user data after successful verification
      storeAuthTokens(token);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      }

      return user;
    }

    throw new Error(response.data.message || 'Email verification failed');
  },

  /**
   * Resend verification code
   */
  async resendVerification(email: string): Promise<void> {
    const response = await apiClient.post<ApiResponse>(API_ENDPOINTS.AUTH.RESEND_VERIFICATION, {
      email,
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to resend verification code');
    }
  },

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordData): Promise<void> {
    const response = await apiClient.post<ApiResponse>(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data);

    if (!response.data.success) {
      throw new Error(response.data.message || 'Password reset request failed');
    }
  },

  /**
   * Reset password with code
   */
  async resetPassword(data: ResetPasswordData): Promise<User> {
    const response = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      data
    );

    if (response.data.success && response.data.data) {
      const { user, token } = response.data.data;

      // Store token and user data after successful password reset (auto-login)
      storeAuthTokens(token);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      }

      return user;
    }

    throw new Error(response.data.message || 'Password reset failed');
  },

  /**
   * Update password for authenticated user
   * Endpoint: PUT /auth/update-password
   */
  async updatePassword(data: Omit<ChangePasswordData, 'confirmPassword'>): Promise<void> {
    const response = await apiClient.put<ApiResponse>(API_ENDPOINTS.AUTH.UPDATE_PASSWORD, data);

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update password');
    }
  },

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<User> {
    // Try to get user from localStorage first
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (storedUser) {
        try {
          return JSON.parse(storedUser);
        } catch (error) {
          console.error('Error parsing stored user data:', error);
        }
      }
    }

    // If not in localStorage, fetch from API
    // This would need a "me" endpoint or similar
    throw new Error('User data not found');
  },

  /**
   * OAuth login initiation
   */
  getOAuthUrl(provider: 'google' | 'github'): string {
    const baseUrl = API_ENDPOINTS.AUTH.OAUTH[provider.toUpperCase() as 'GOOGLE' | 'GITHUB'];
    return `${baseUrl}?redirect_uri=${encodeURIComponent(window.location.origin + '/auth/callback')}`;
  },

  /**
   * Handle OAuth callback
   */
  async handleOAuthCallback(code: string, state: string): Promise<AuthUser> {
    const response = await apiClient.get<ApiResponse<AuthUser>>(API_ENDPOINTS.AUTH.OAUTH.CALLBACK, {
      params: { code, state },
    });

    if (response.data.success && response.data.data) {
      const { user, tokens } = response.data.data;

      // Store tokens
      storeAuthTokens(tokens.accessToken, tokens.refreshToken, true);

      // Store user data
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      }

      return response.data.data;
    }

    throw new Error(response.data.message || 'OAuth authentication failed');
  },
};
