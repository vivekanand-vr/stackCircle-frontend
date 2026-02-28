/**
 * MentionDropdownSkeleton Component
 *
 * Loading skeleton for mention dropdown
 */

'use client';

export function MentionDropdownSkeleton() {
  return (
    <div className="py-1">
      {[1, 2, 3].map((item) => (
        <div key={item} className="px-3 py-2.5 flex items-center gap-3">
          {/* Avatar Skeleton */}
          <div className="shrink-0">
            <div className="w-8 h-8 rounded-full bg-base-300 animate-pulse"></div>
          </div>

          {/* User Info Skeleton */}
          <div className="flex-1 space-y-2">
            <div className="h-3.5 bg-base-300 rounded animate-pulse w-3/4"></div>
            <div className="h-3 bg-base-300 rounded animate-pulse w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
