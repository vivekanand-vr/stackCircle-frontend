/**
 * Toaster Component
 *
 * Toast notifications with Tailwind styling
 * Supports light/dark themes and mobile responsive
 */

'use client';

import { Toaster as Sonner } from 'sonner';
import { useTheme } from '@/lib/context/ThemeContext';

export function Toaster() {
  const { currentTheme } = useTheme();

  return (
    <Sonner
      theme={currentTheme === 'dark' ? 'dark' : 'light'}
      position="top-center"
      expand={false}
      richColors={false}
      closeButton={true}
      icons={{
        success: undefined,
        error: undefined,
        warning: undefined,
        info: undefined,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'w-full sm:w-[356px] flex items-center gap-3 p-4 rounded-lg shadow-lg bg-base-100 text-base-content border-l-4 border-r border-t border-b transition-all duration-200',
          title: 'font-semibold text-sm sm:text-base text-base-content',
          description: 'text-xs sm:text-sm text-base-content/70 mt-1',
          actionButton: 'px-3 py-1.5 rounded-md text-sm font-medium bg-primary text-white',
          cancelButton: 'px-3 py-1.5 rounded-md text-sm font-medium bg-base-200 text-base-content',
          closeButton:
            'absolute right-2 top-2 p-1.5 rounded-md transition-colors text-base-content/50 hover:text-base-content hover:bg-base-200',
          success: '!border-l-success border-success/50',
          error: '!border-l-error border-error/50',
          warning: '!border-l-warning border-warning/50',
          info: '!border-l-primary border-primary/50',
          default: '!border-l-base-content/50 border-base-300',
          loading: '!border-l-primary border-primary/50',
        },
      }}
    />
  );
}
