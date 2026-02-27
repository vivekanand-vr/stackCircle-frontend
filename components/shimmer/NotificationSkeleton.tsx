/**
 * Notification Skeleton Component
 *
 * Loading placeholder for notification items
 */

export function NotificationSkeleton() {
  return (
    <div className="border border-base-300 rounded-xl p-2 shadow-xl animate-pulse">
      <div className="flex gap-3">
        {/* Avatar Skeleton */}
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-base-300" />
          {/* Icon Badge Skeleton */}
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-base-200 rounded-full" />
        </div>

        {/* Content Skeleton */}
        <div className="flex-1 min-w-0 space-y-2">
          {/* Text Lines */}
          <div className="space-y-1.5">
            <div className="h-3 bg-base-300 rounded w-3/4" />
            <div className="h-3 bg-base-300 rounded w-1/2" />
          </div>

          {/* Optional Post Preview */}
          <div className="h-6 bg-base-200 rounded w-full" />

          {/* Timestamp */}
          <div className="h-2 bg-base-300 rounded w-20" />
        </div>
      </div>
    </div>
  );
}

/**
 * Multiple Notification Skeletons
 */
interface NotificationSkeletonListProps {
  count?: number;
}

export function NotificationSkeletonList({ count = 3 }: NotificationSkeletonListProps) {
  return (
    <div className="p-2 space-y-2">
      {Array.from({ length: count }).map((_, index) => (
        <NotificationSkeleton key={index} />
      ))}
    </div>
  );
}
