/**
 * Authentication Context
 * 
 * Provides authentication state and functions throughout the application
 */

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthService } from '@/lib/api/services/auth.service';
import { isAuthenticated, clearAuthData } from '@/lib/api/client';
import { STORAGE_KEYS } from '@/config/env';
import type {
  User,
  LoginCredentials,
  RegisterData,
  AuthUser,
} from '@/lib/types/user.types';
import type { RequestStatus } from '@/lib/types/common.types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  status: RequestStatus;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize auth state from storage
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (isAuthenticated()) {
          // Try to get user from localStorage
          const storedUser = localStorage.getItem(STORAGE_KEYS.USER_DATA);
          if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);
          }
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        // Clear invalid data
        clearAuthData();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login function
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    setStatus('loading');
    setError(null);

    try {
      const userData: User = await AuthService.login(credentials);
      setUser(userData);
      setStatus('success');
    } catch (err: any) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      setStatus('error');
      throw err;
    }
  }, []);

  /**
   * Register function
   */
  const register = useCallback(async (data: RegisterData) => {
    setStatus('loading');
    setError(null);

    try {
      const userData: User = await AuthService.register(data);
      setUser(userData);
      setStatus('success');
    } catch (err: any) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      setStatus('error');
      throw err;
    }
  }, []);

  /**
   * Logout function
   */
  const logout = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      await AuthService.logout();
      setUser(null);
      setStatus('success');
    } catch (err: any) {
      const errorMessage = err.message || 'Logout failed.';
      setError(errorMessage);
      setStatus('error');
      // Even if API call fails, clear local state
      setUser(null);
    }
  }, []);

  /**
   * Update user data
   */
  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
    // Update localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(updatedUser));
    }
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
    setStatus('idle');
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    status,
    error,
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to use auth context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
