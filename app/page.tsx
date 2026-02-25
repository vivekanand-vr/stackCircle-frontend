/**
 * Landing Page
 * Redirects users to appropriate page based on authentication status
 * - Authenticated users -> /feed
 * - Unauthenticated users -> /login
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace('/feed');
      } else {
        router.replace('/login');
      }
    }
  }, [isAuthenticated, isLoading, router]);

  return <LoadingSpinner />;
}