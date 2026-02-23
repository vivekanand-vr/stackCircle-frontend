/**
 * TopPostsSkeleton Component
 * Shimmer loading state for TopPosts sidebar component
 */

'use client';

export default function TopPostsSkeleton() {
  return (
    <div className="sticky top-20">
      <div className="card bg-base-100 shadow-md border border-base-300 rounded-2xl p-4 sm:p-6 animate-pulse">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4 sm:mb-5">
          <div className="w-4 h-4 sm:w-5 sm:h-5 bg-base-300 rounded"></div>
          <div className="h-4 sm:h-5 bg-base-300 rounded w-20 sm:w-24"></div>
        </div>

        {/* Trending Posts Skeleton */}
        <div className="space-y-3 sm:space-y-4">
          {[1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              className="pb-3 sm:pb-4 border-b border-base-300 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start gap-2 sm:gap-3">
                {/* Rank Number */}
                <div className="w-5 h-7 sm:w-6 sm:h-8 bg-base-300 rounded"></div>

                {/* Post Content */}
                <div className="flex-1 min-w-0">
                  {/* Title Skeleton */}
                  <div className="space-y-1.5 sm:space-y-2 mb-2">
                    <div className="h-3 bg-base-300 rounded w-full"></div>
                    <div className="h-3 bg-base-300 rounded w-4/5"></div>
                  </div>

                  {/* Tag and Stats */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <div className="h-4 sm:h-5 bg-base-300 rounded w-14 sm:w-16"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="h-2.5 sm:h-3 bg-base-300 rounded w-6 sm:w-8"></div>
                      <div className="h-2.5 sm:h-3 bg-base-300 rounded w-6 sm:w-8"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
