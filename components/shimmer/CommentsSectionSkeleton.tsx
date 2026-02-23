/**
 * CommentsSectionSkeleton Component
 * Shimmer loading state for CommentsSection component
 */

'use client';

import CommentSkeleton from './CommentSkeleton';

export default function CommentsSectionSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 rounded-2xl animate-pulse">
      {/* Header Skeleton */}
      <div className="h-5 sm:h-6 bg-base-300 rounded w-32 mb-4"></div>

      {/* Sort Options Skeleton */}
      <div className="flex items-center gap-2 sm:gap-3 mb-6 pb-4 border-b border-base-300">
        <div className="h-8 w-16 bg-base-300 rounded"></div>
        <div className="h-8 w-20 bg-base-300 rounded"></div>
        <div className="h-8 w-18 bg-base-300 rounded"></div>
      </div>

      {/* Add Comment Skeleton */}
      <div className="mb-6">
        <div className="w-full h-24 bg-base-300 rounded-lg mb-3"></div>
        <div className="flex justify-end gap-3">
          <div className="h-10 w-32 bg-base-300 rounded"></div>
        </div>
      </div>

      {/* Comments List Skeleton */}
      <div className="space-y-6">
        <CommentSkeleton withReplies={true} />
        <CommentSkeleton />
        <CommentSkeleton />
      </div>
    </div>
  );
}
