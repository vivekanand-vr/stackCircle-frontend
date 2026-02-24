/**
 * CommentSkeleton Component
 * Shimmer loading state for Comment component
 */

'use client';

export default function CommentSkeleton({ withReplies = false }: { withReplies?: boolean }) {
  return (
    <div className="animate-pulse">
      <div className="flex items-start gap-2 sm:gap-3">
        {/* Avatar Skeleton */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-base-300 shrink-0"></div>

        <div className="flex-1 min-w-0">
          {/* Author Info Skeleton */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
            <div className="h-3 sm:h-4 bg-base-300 rounded w-24 sm:w-32"></div>
            <div className="h-2.5 sm:h-3 bg-base-300 rounded w-16 sm:w-20"></div>
          </div>

          {/* Comment Content Skeleton */}
          <div className="space-y-1.5 sm:space-y-2 mb-2 sm:mb-3">
            <div className="h-3 sm:h-4 bg-base-300 rounded w-full"></div>
            <div className="h-3 sm:h-4 bg-base-300 rounded w-11/12 sm:w-5/6"></div>
            <div className="h-3 sm:h-4 bg-base-300 rounded w-10/12 sm:w-4/5"></div>
          </div>

          {/* Actions Skeleton */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="h-7 sm:h-8 w-14 sm:w-16 bg-base-300 rounded"></div>
            <div className="h-7 sm:h-8 w-14 sm:w-16 bg-base-300 rounded"></div>
            <div className="h-7 sm:h-8 w-14 sm:w-16 bg-base-300 rounded"></div>
          </div>

          {/* Replies Skeleton (Optional) */}
          {withReplies && (
            <div className="ml-4 sm:ml-6 mt-3 sm:mt-4 space-y-3 sm:space-y-4 border-l-2 border-base-300 pl-3 sm:pl-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-base-300 shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <div className="h-2.5 sm:h-3 bg-base-300 rounded w-20 sm:w-24 mb-1.5 sm:mb-2"></div>
                  <div className="space-y-1.5 sm:space-y-2 mb-1.5 sm:mb-2">
                    <div className="h-2.5 sm:h-3 bg-base-300 rounded w-full"></div>
                    <div className="h-2.5 sm:h-3 bg-base-300 rounded w-9/12 sm:w-3/4"></div>
                  </div>
                  <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                    <div className="h-6 sm:h-6 w-10 sm:w-12 bg-base-300 rounded"></div>
                    <div className="h-6 sm:h-6 w-10 sm:w-12 bg-base-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
