/**
 * Client-side Providers
 * 
 * Wraps the application with necessary context providers
 */

'use client';

import { AuthProvider } from '@/lib/context/AuthContext';
import { ThemeProvider } from '@/lib/context/ThemeContext';
import { NotificationProvider } from '@/lib/context/NotificationContext';
import { TourProvider } from '@/lib/context/TourContext';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider defaultTheme="dark">
      <AuthProvider>
        <NotificationProvider>
          <TourProvider>{children}</TourProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
