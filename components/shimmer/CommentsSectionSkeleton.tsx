/**
 * CommentsSectionSkeleton Component
 * Shimmer loading state for CommentsSection component
 */

'use client';

import CommentSkeleton from './CommentSkeleton';

export default function CommentsSectionSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl animate-pulse">
      {/* Header Skeleton */}
      <div className="h-4 sm:h-5 md:h-6 bg-base-300 rounded w-24 sm:w-32 mb-3 sm:mb-4"></div>

      {/* Sort Options Skeleton */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-base-300 overflow-x-auto">
        <div className="h-7 sm:h-8 w-14 sm:w-16 bg-base-300 rounded shrink-0"></div>
        <div className="h-7 sm:h-8 w-16 sm:w-20 bg-base-300 rounded shrink-0"></div>
        <div className="h-7 sm:h-8 w-14 sm:w-18 bg-base-300 rounded shrink-0"></div>
      </div>

      {/* Add Comment Skeleton */}
      <div className="mb-4 sm:mb-6">
        <div className="w-full h-20 sm:h-24 bg-base-300 rounded-lg mb-2 sm:mb-3"></div>
        <div className="flex justify-end gap-2 sm:gap-3">
          <div className="h-9 sm:h-10 w-28 sm:w-32 bg-base-300 rounded"></div>
        </div>
      </div>

      {/* Comments List Skeleton */}
      <div className="space-y-4 sm:space-y-6">
        <CommentSkeleton withReplies={true} />
        <CommentSkeleton />
        <CommentSkeleton />
      </div>
    </div>
  );
}
