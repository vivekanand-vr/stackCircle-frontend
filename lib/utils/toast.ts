/**
 * Toast Utility
 *
 * Wrapper around sonner toast with Tailwind styling
 * Provides consistent toast notifications across the application
 */

import { DURATIONS_CONFIG } from '@/config/env';
import { toast as sonnerToast, type ExternalToast } from 'sonner';

// Custom toast configuration
const toastConfig: ExternalToast = {
  duration: DURATIONS_CONFIG.TOAST,
  closeButton: true,
};

export const toast = {
  /**
   * Success Toast - Green theme
   */
  success: (message: string, description?: string) => {
    return sonnerToast.success(message, {
      ...toastConfig,
      description,
    });
  },

  /**
   * Error Toast - Red theme
   */
  error: (message: string, description?: string) => {
    return sonnerToast.error(message, {
      ...toastConfig,
      description,
    });
  },

  /**
   * Info/Primary Toast - Purple theme
   */
  info: (message: string, description?: string) => {
    return sonnerToast.info(message, {
      ...toastConfig,
      description,
    });
  },

  /**
   * Warning Toast - Orange theme
   */
  warning: (message: string, description?: string) => {
    return sonnerToast.warning(message, {
      ...toastConfig,
      description,
    });
  },

  /**
   * Default Toast
   */
  message: (message: string, description?: string) => {
    return sonnerToast(message, {
      ...toastConfig,
      description,
    });
  },

  /**
   * Promise Toast - Shows loading, success, and error states
   */
  promise: <T>(
    promise: Promise<T>,
    {
      loading,
      success,
      error,
    }: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    }
  ) => {
    return sonnerToast.promise(promise, {
      ...toastConfig,
      loading,
      success,
      error,
    });
  },

  /**
   * Dismiss a specific toast
   */
  dismiss: (toastId?: string | number) => {
    return sonnerToast.dismiss(toastId);
  },

  /**
   * Dismiss all toasts
   */
  dismissAll: () => {
    return sonnerToast.dismiss();
  },
};
