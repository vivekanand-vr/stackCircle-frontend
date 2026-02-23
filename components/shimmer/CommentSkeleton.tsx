/**
 * CommentSkeleton Component
 * Shimmer loading state for Comment component
 */

'use client';

export default function CommentSkeleton({ withReplies = false }: { withReplies?: boolean }) {
  return (
    <div className="animate-pulse">
      <div className="flex items-start gap-3">
        {/* Avatar Skeleton */}
        <div className="w-10 h-10 rounded-full bg-base-300 shrink-0"></div>

        <div className="flex-1 min-w-0">
          {/* Author Info Skeleton */}
          <div className="flex items-center gap-2 mb-2">
            <div className="h-4 bg-base-300 rounded w-32"></div>
            <div className="h-3 bg-base-300 rounded w-20"></div>
          </div>

          {/* Comment Content Skeleton */}
          <div className="space-y-2 mb-3">
            <div className="h-4 bg-base-300 rounded w-full"></div>
            <div className="h-4 bg-base-300 rounded w-5/6"></div>
            <div className="h-4 bg-base-300 rounded w-4/5"></div>
          </div>

          {/* Actions Skeleton */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-16 bg-base-300 rounded"></div>
            <div className="h-8 w-16 bg-base-300 rounded"></div>
            <div className="h-8 w-16 bg-base-300 rounded"></div>
          </div>

          {/* Replies Skeleton (Optional) */}
          {withReplies && (
            <div className="ml-6 mt-4 space-y-4 border-l-2 border-base-300 pl-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-base-300 shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <div className="h-3 bg-base-300 rounded w-24 mb-2"></div>
                  <div className="space-y-2 mb-2">
                    <div className="h-3 bg-base-300 rounded w-full"></div>
                    <div className="h-3 bg-base-300 rounded w-3/4"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-6 w-12 bg-base-300 rounded"></div>
                    <div className="h-6 w-12 bg-base-300 rounded"></div>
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
