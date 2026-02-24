/**
 * UserCardSkeleton Component
 *
 * Loading skeleton for UserCard
 */

'use client';

export default function UserCardSkeleton() {
  return (
    <div className="card bg-base-200 shadow-md border border-base-300 rounded-xl">
      <div className="card-body p-4 sm:p-5">
        <div className="flex items-start gap-4">
          {/* Avatar Skeleton */}
          <div className="avatar shrink-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-base-300 animate-pulse"></div>
          </div>

          {/* User Info Skeleton */}
          <div className="flex-1 space-y-3">
            {/* Name and Username */}
            <div className="space-y-2">
              <div className="h-5 w-32 bg-base-300 rounded animate-pulse"></div>
              <div className="h-4 w-24 bg-base-300 rounded animate-pulse"></div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <div className="h-3 w-full bg-base-300 rounded animate-pulse"></div>
              <div className="h-3 w-3/4 bg-base-300 rounded animate-pulse"></div>
            </div>

            {/* Location/Job */}
            <div className="flex gap-2">
              <div className="h-3 w-20 bg-base-300 rounded animate-pulse"></div>
              <div className="h-3 w-32 bg-base-300 rounded animate-pulse"></div>
            </div>

            {/* Skills */}
            <div className="flex gap-1.5">
              <div className="h-5 w-16 bg-base-300 rounded-full animate-pulse"></div>
              <div className="h-5 w-20 bg-base-300 rounded-full animate-pulse"></div>
              <div className="h-5 w-12 bg-base-300 rounded-full animate-pulse"></div>
            </div>

            {/* Stats */}
            <div className="flex gap-4">
              <div className="h-3 w-12 bg-base-300 rounded animate-pulse"></div>
              <div className="h-3 w-16 bg-base-300 rounded animate-pulse"></div>
              <div className="h-3 w-14 bg-base-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * UserCardsListSkeleton
 * Renders multiple UserCardSkeleton components
 */
export function UserCardsListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <UserCardSkeleton key={index} />
      ))}
    </div>
  );
}
