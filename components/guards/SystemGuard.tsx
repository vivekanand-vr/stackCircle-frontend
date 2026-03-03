/**
 * SystemGuard Component
 *
 * Protects routes that require system user access
 * Shows 403 Forbidden page if user is not a system user
 */

'use client';

import { useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Forbidden from '@/app/forbidden';
import { Loader2 } from 'lucide-react';

interface SystemGuardProps {
  children: React.ReactNode;
}

export default function SystemGuard({ children }: SystemGuardProps) {
  const { user, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-base-content/60">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Show 403 Forbidden if not authenticated or not a system user
  if (!user || !user.isSystem) {
    return <Forbidden />;
  }

  // User is a system user, render protected content
  return <>{children}</>;
}
