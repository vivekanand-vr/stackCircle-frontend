/**
 * BadgeCardSkeleton Component
 *
 * Loading skeleton for badge cards
 */

export default function BadgeCardSkeleton() {
  return (
    <div className="bg-base-200 rounded-lg border-2 border-base-300 p-4 animate-pulse">
      <div className="flex items-start gap-3">
        {/* Icon Skeleton */}
        <div className="w-16 h-16 rounded-full bg-base-300" />

        {/* Content Skeleton */}
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-base-300 rounded w-3/4" />
              <div className="h-4 bg-base-300 rounded w-1/4" />
            </div>
            <div className="w-8 h-8 bg-base-300 rounded" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-base-300 rounded w-full" />
            <div className="h-3 bg-base-300 rounded w-2/3" />
          </div>
          <div className="h-4 bg-base-300 rounded w-1/2" />
        </div>
      </div>
    </div>
  );
}

export function BadgeListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <BadgeCardSkeleton key={index} />
      ))}
    </div>
  );
}
