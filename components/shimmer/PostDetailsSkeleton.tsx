/**
 * PostDetailsSkeleton Component
 * Shimmer loading state for PostDetails component
 */

'use client';

export default function PostDetailsSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 mb-6 rounded-2xl animate-pulse">
      {/* Post Content */}
      <div className="flex-1 min-w-0">
        {/* Type Badge Skeleton */}
        <div className="inline-block h-6 w-24 bg-base-300 rounded-full mb-3"></div>

        {/* Title Skeleton */}
        <div className="space-y-3 mb-4">
          <div className="h-6 sm:h-7 bg-base-300 rounded w-full"></div>
          <div className="h-6 sm:h-7 bg-base-300 rounded w-3/4"></div>
        </div>

        {/* Author Info Skeleton */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-base-300"></div>
          <div className="flex-1">
            <div className="h-4 bg-base-300 rounded w-32 mb-2"></div>
            <div className="h-3 bg-base-300 rounded w-48"></div>
          </div>
        </div>

        {/* Tags Skeleton */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="h-7 bg-base-300 rounded-md w-20"></div>
          <div className="h-7 bg-base-300 rounded-md w-24"></div>
          <div className="h-7 bg-base-300 rounded-md w-16"></div>
        </div>

        {/* Post Content Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-base-300 rounded w-full"></div>
          <div className="h-4 bg-base-300 rounded w-full"></div>
          <div className="h-4 bg-base-300 rounded w-5/6"></div>
          <div className="h-4 bg-base-300 rounded w-full"></div>
          <div className="h-4 bg-base-300 rounded w-4/5"></div>
          <div className="h-4 bg-base-300 rounded w-full"></div>
          <div className="h-4 bg-base-300 rounded w-3/4"></div>
        </div>

        {/* Actions & Stats Skeleton */}
        <div className="flex flex-wrap items-center gap-3 pt-4">
          {/* Like Button Skeleton */}
          <div className="h-10 w-20 bg-base-300 rounded-lg"></div>

          {/* Dislike Button Skeleton */}
          <div className="h-10 w-20 bg-base-300 rounded-lg"></div>

          {/* Divider */}
          <div className="h-6 w-px bg-base-300 hidden sm:block"></div>

          {/* Views Skeleton */}
          <div className="h-4 w-24 bg-base-300 rounded"></div>

          {/* Comments Skeleton */}
          <div className="h-4 w-28 bg-base-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}
