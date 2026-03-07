/**
 * Authenticated Layout
 *
 * Centralized authentication guard for all protected routes
 * Redirects to /login if user is not authenticated
 * Includes persistent Navbar across all authenticated pages
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { useTour } from '@/hooks/feed/useTour';
import LoadingSpinner from '@/components/LoadingSpinner';
import Navbar from '@/components/layout/Navbar';


export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
    const { isTourActive, hasCompletedTour, startTour, completeTour, skipTour, resetTour, isMobile } =
      useTour();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // Only redirect after auth state is determined
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return <LoadingSpinner message="Authenticating..." />;
  }

  // Don't render protected content if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      {children}
    </div>
  );
}
