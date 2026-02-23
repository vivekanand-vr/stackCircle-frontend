/**
 * PostCardSkeleton Component
 * Shimmer loading state for PostCard component
 */

'use client';

export default function PostCardSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md rounded-xl border border-base-300 p-3 sm:p-4 animate-pulse">
      <div className="flex items-start gap-2 sm:gap-3">
        {/* Avatar Skeleton */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-base-300 shrink-0"></div>

        {/* Content Skeleton */}
        <div className="flex-1 min-w-0">
          {/* Author Info Skeleton */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-2">
            <div className="h-3 sm:h-4 bg-base-300 rounded w-20 sm:w-24"></div>
            <div className="h-2 sm:h-3 bg-base-300 rounded w-10 sm:w-12"></div>
          </div>

          {/* Title Skeleton */}
          <div className="space-y-1.5 sm:space-y-2 mb-2 sm:mb-3">
            <div className="h-3.5 sm:h-4 bg-base-300 rounded w-full"></div>
            <div className="h-3.5 sm:h-4 bg-base-300 rounded w-3/4"></div>
          </div>

          {/* Content Preview Skeleton */}
          <div className="space-y-1.5 sm:space-y-2 mb-2 sm:mb-3">
            <div className="h-3 bg-base-300 rounded w-full"></div>
            <div className="h-3 bg-base-300 rounded w-5/6"></div>
          </div>

          {/* Tags Skeleton */}
          <div className="flex gap-1.5 sm:gap-2 mb-2 sm:mb-3 flex-wrap">
            <div className="h-5 sm:h-6 bg-base-300 rounded-md w-14 sm:w-16"></div>
            <div className="h-5 sm:h-6 bg-base-300 rounded-md w-16 sm:w-20"></div>
            <div className="h-5 sm:h-6 bg-base-300 rounded-md w-12 sm:w-14"></div>
          </div>

          {/* Stats Skeleton */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-base-300 rounded"></div>
              <div className="h-2.5 sm:h-3 bg-base-300 rounded w-5 sm:w-6"></div>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-base-300 rounded"></div>
              <div className="h-2.5 sm:h-3 bg-base-300 rounded w-5 sm:w-6"></div>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-base-300 rounded"></div>
              <div className="h-2.5 sm:h-3 bg-base-300 rounded w-5 sm:w-6"></div>
            </div>
          </div>
        </div>

        {/* Menu Button Skeleton */}
        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-base-300 rounded opacity-0 sm:opacity-100"></div>
      </div>
    </div>
  );
}

/**
 * PostsListSkeleton Component
 * Shows 3 post card skeletons for initial loading state
 */
export function PostsListSkeleton() {
  return (
    <div className="space-y-4">
      <PostCardSkeleton />
      <PostCardSkeleton />
      <PostCardSkeleton />
    </div>
  );
}
