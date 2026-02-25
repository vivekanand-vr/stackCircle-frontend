/**
 * 404 Not Found Page
 * Displayed when a route doesn't exist
 */

'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Home, ArrowLeft, FileQuestion } from 'lucide-react';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="text-center max-w-md">
        {/* 404 Illustration */}
        <div className="mb-8 relative">
          {/* Background icon with animation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5">
            <FileQuestion className="w-72 h-72 text-primary animate-pulse" />
          </div>

          {/* 404 Text and Icon Side by Side */}
          <div className="flex items-center justify-center gap-4 relative z-10">
            <h1 className="text-9xl font-bold text-primary">404</h1>

            {/* Icon on the right */}
            <div className="bg-error/10 border-2 border-error/20 rounded-full p-4">
              <FileQuestion className="w-10 h-10 text-error" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-base-content mb-3">Page Not Found</h2>
        <p className="text-base-content/60 mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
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
            Need help?{' '}
            <a href="/profile" className="text-primary hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
