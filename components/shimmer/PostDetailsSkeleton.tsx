/**
 * PostDetailsSkeleton Component
 * Shimmer loading state for PostDetails component
 */

'use client';

export default function PostDetailsSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl animate-pulse">
      {/* Post Content */}
      <div className="flex-1 min-w-0">
        {/* Type Badge Skeleton */}
        <div className="inline-block h-5 sm:h-6 w-20 sm:w-24 bg-base-300 rounded-full mb-2 sm:mb-3"></div>

        {/* Title Skeleton */}
        <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
          <div className="h-5 sm:h-6 md:h-7 bg-base-300 rounded w-full"></div>
          <div className="h-5 sm:h-6 md:h-7 bg-base-300 rounded w-4/5 sm:w-3/4"></div>
          <div className="h-5 sm:h-6 md:h-7 bg-base-300 rounded w-3/5 sm:hidden"></div>
        </div>

        {/* Author Info Skeleton */}
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-base-300 shrink-0"></div>
          <div className="flex-1 min-w-0">
            <div className="h-3 sm:h-4 bg-base-300 rounded w-24 sm:w-32 mb-1.5 sm:mb-2"></div>
            <div className="h-2.5 sm:h-3 bg-base-300 rounded w-32 sm:w-48"></div>
          </div>
        </div>

        {/* Tags Skeleton */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          <div className="h-6 sm:h-7 bg-base-300 rounded-md w-16 sm:w-20"></div>
          <div className="h-6 sm:h-7 bg-base-300 rounded-md w-20 sm:w-24"></div>
          <div className="h-6 sm:h-7 bg-base-300 rounded-md w-14 sm:w-16"></div>
        </div>

        {/* Post Content Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-full"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-full"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-11/12 sm:w-5/6"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-full hidden sm:block"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-10/12 sm:w-4/5 hidden sm:block"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-full hidden sm:block"></div>
          <div className="h-3.5 sm:h-4 bg-base-300 rounded w-9/12 sm:w-3/4 hidden sm:block"></div>
        </div>

        {/* Actions & Stats Skeleton */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-base-300">
          {/* Like Button Skeleton */}
          <div className="h-8 sm:h-10 w-16 sm:w-20 bg-base-300 rounded-lg"></div>

          {/* Dislike Button Skeleton */}
          <div className="h-8 sm:h-10 w-16 sm:w-20 bg-base-300 rounded-lg"></div>

          {/* Divider */}
          <div className="h-5 sm:h-6 w-px bg-base-300 hidden md:block"></div>

          {/* Views Skeleton */}
          <div className="h-3 sm:h-4 w-20 sm:w-24 bg-base-300 rounded"></div>

          {/* Comments Skeleton */}
          <div className="h-3 sm:h-4 w-24 sm:w-28 bg-base-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}
