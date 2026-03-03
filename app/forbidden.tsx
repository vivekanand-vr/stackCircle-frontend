/**
 * 403 Forbidden Page
 * Displayed when a user tries to access a system-only resource
 */

'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Home, ArrowLeft, ShieldAlert } from 'lucide-react';

export default function Forbidden() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="text-center max-w-md">
        {/* 403 Illustration */}
        <div className="mb-8 relative">
          {/* Background icon with animation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5">
            <ShieldAlert className="w-72 h-72 text-primary animate-pulse" />
          </div>

          {/* 403 Text and Icon Side by Side */}
          <div className="flex items-center justify-center gap-4 relative z-10">
            <h1 className="text-9xl font-bold text-primary">403</h1>

            {/* Icon on the right */}
            <div className="bg-error/10 border-2 border-error/20 rounded-full p-4">
              <ShieldAlert className="w-10 h-10 text-error" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-base-content mb-3">Access Denied</h2>
        <p className="text-base-content/60 mb-8">
          Sorry, you don't have permission to access this page. This area is restricted to system
          administrators only.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-row gap-3 justify-center">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="gap-2"
            iconLeft={<ArrowLeft className="w-4 h-4" />}
          >
            Go Back
          </Button>
          <Button
            onClick={() => router.push('/feed')}
            variant="primary"
            className="gap-2"
            iconLeft={<Home className="w-4 h-4" />}
          >
            Go to Feed
          </Button>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t border-base-300">
          <p className="text-sm text-base-content/50">
            Need system access?{' '}
            <a href="/profile" className="text-primary hover:underline">
              Contact Administrator
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
