/**
 * CreatePostSkeleton Component
 * Shimmer loading state for Create Post page
 */

'use client';

export default function CreatePostSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header Skeleton */}
      <div className="mb-6 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div>
            <div className="h-8 sm:h-9 bg-base-300 rounded w-48 sm:w-56 mb-2"></div>
            <div className="h-4 bg-base-300 rounded w-64 sm:w-80"></div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-20 bg-base-300 rounded"></div>
            <div className="h-10 w-20 bg-base-300 rounded"></div>
          </div>
        </div>
        <div className="h-10 w-32 bg-base-300 rounded"></div>
      </div>

      {/* Main Content Skeleton */}
      <div className="bg-base-100 rounded-lg border border-base-300 overflow-hidden animate-pulse">
        {/* Title Input Section */}
        <div className="px-6 py-4 border-b border-base-300">
          <div className="h-8 bg-base-300 rounded w-full max-w-md"></div>
        </div>

        {/* Toolbar Section */}
        <div className="px-6 py-3 border-b border-base-300">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Type Dropdown Skeleton */}
            <div className="h-10 w-28 bg-base-300 rounded-lg"></div>

            <div className="h-6 w-px bg-base-300 hidden sm:block"></div>

            {/* Tag Input Skeleton */}
            <div className="flex-1 min-w-50">
              <div className="h-10 bg-base-300 rounded-lg w-full"></div>
            </div>

            <div className="h-6 w-px bg-base-300 hidden sm:block"></div>

            {/* Image Button Skeleton */}
            <div className="h-10 w-20 bg-base-300 rounded"></div>
          </div>
        </div>

        {/* Editor and Preview Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-base-300">
          {/* Editor Section Skeleton */}
          <div className="flex flex-col p-4 sm:p-6 space-y-4">
            {/* Toolbar buttons */}
            <div className="flex gap-2 flex-wrap">
              <div className="h-8 w-8 bg-base-300 rounded"></div>
              <div className="h-8 w-8 bg-base-300 rounded"></div>
              <div className="h-8 w-8 bg-base-300 rounded"></div>
              <div className="h-8 w-8 bg-base-300 rounded"></div>
              <div className="h-8 w-8 bg-base-300 rounded"></div>
            </div>

            {/* Editor content lines */}
            <div className="space-y-3">
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-5/6"></div>
              <div className="h-4 bg-base-300 rounded w-4/5"></div>
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-3/4"></div>
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-2/3"></div>
              <div className="h-4 bg-base-300 rounded w-5/6"></div>
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-4/5"></div>
            </div>
          </div>

          {/* Preview Section Skeleton */}
          <div className="hidden lg:flex flex-col p-4 sm:p-6 space-y-4">
            <div className="h-5 bg-base-300 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-5/6"></div>
            </div>
            <div className="h-5 bg-base-300 rounded w-2/3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-base-300 rounded w-full"></div>
              <div className="h-4 bg-base-300 rounded w-4/5"></div>
              <div className="h-4 bg-base-300 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
